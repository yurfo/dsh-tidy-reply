    const soundCopy = {
      sndMain:['声音提醒','Sound alerts'], sndVolume:['音量','Volume'], sndPreview:['试听','Preview'],
      sndLocal:['设置即时保存在当前浏览器，不随排版配置导出。只监听本页已连接的会话；网页关闭、系统静音或限制自动播放时可能无声。','Saved immediately in this browser only, outside formatting exports. Only connected sessions are monitored. Closed, muted or restricted pages may not play sounds.'],
      sndDone:['回答完成','Reply complete'], sndPending:['等待确认或回答','Input requested'], sndFailed:['回合报错','Turn error'],
      sndCrystal:['水晶清响','Crystal'], sndKnock:['柔和轻叩','Soft knock'], sndLow:['低声回落','Downward tone'], sndMine:['自定义','Custom'],
      sndFile:['自定义音频（1 个 MP3 / WAV，最大 1 MiB，最长 10 秒）','Custom clip (one MP3 / WAV, up to 1 MiB and 10 seconds)'],
      sndClear:['移除自定义音频','Remove custom clip'], sndBad:['无法读取或解码。请选择不超过 1 MiB、10 秒以内的 MP3 或 WAV。','Cannot read or decode. Choose a supported MP3 or WAV up to 1 MiB and 10 seconds.'],
      sndBlocked:['播放失败。请检查媒体权限，点击试听后再试。','Could not play audio. Check media permissions and click Preview.'],
      sndMissing:['当前客户端不提供此事件，只能试听。','Preview only: this event is unavailable on this client.'],
      sndStore:['无法保存，原设置未更改。请检查本地存储权限或容量。','Could not save. Previous settings kept. Check browser storage access and quota.'],
      sndSaved:['已在本机保存','Saved locally'], sndBusy:['正在检查音频…','Checking clip…'], sndSelect:['选择音效','Select tone']
    }
    const soundEvents = ['done','pending','failed']
    const soundStoreKey = 'dsh-tidy-reply:sounds:1'
    const soundLimit = 1024 * 1024
    function soundPrefs(raw) {
      let o
      try { o = JSON.parse(raw) } catch {}
      const clip = typeof o?.clip==='string' && o.clip.length<1400000 && /^data:audio\/(wav|mpeg);base64,[a-zA-Z0-9+/]+=*$/.test(o.clip) ? o.clip : ''
      const out = {on:o?.on===true, volume:Number.isInteger(o?.volume)?Math.max(0,Math.min(100,o.volume)):50,clip}
      for (const k of soundEvents) {
        const tone = o?.[k]?.tone
        out[k]={enabled:o?.[k]?.enabled!==false,tone:soundEvents.includes(tone)||(tone==='custom'&&clip) ? tone:k}
      }
      return out
    }
    function soundDelta(id, change) {
      if (change?.kind!=='append') return []
      const items=[]
      for (const {event} of change.entries||[]) {
        if (event?.type!=='turn/end' || !Number.isSafeInteger(event.data?.turn)) continue
        const reason=event.data.reason?.kind
        if (reason==='completed' || reason==='error') items.push([reason==='completed'?'done':'failed',JSON.stringify([id,'turn',event.data.turn])])
      }
      return items
    }
    function soundPending(snapshot) {
      const keys=[]
      for (const [id,p] of snapshot) if (p?.key && ['approval','question','plan-review'].includes(p.kind)) keys.push(JSON.stringify([id,'input',p.key]))
      return keys
    }
    function soundHistory() {
      const seen=new Set()
      return key=>{
        if (seen.has(key)) return false
        seen.add(key)
        if (seen.size>256) seen.delete(seen.values().next().value)
        return true
      }
    }
    function soundListen(sessions, inputs, emit, fault) {
      const watched=new Map(), off=[], fresh=soundHistory()
      let live=true
      const safe=(k,fn)=>()=>{ if (live) try { fn() } catch { fault(k) } }
      const sync=safe('done',()=>{
        const {byId}=sessions.list.getSnapshot()
        for (const [id,w] of watched) if (!byId[id] || sessions.binding(id)!==w.binding) { w.stop(); watched.delete(id) }
        for (const [id,row] of Object.entries(byId)) {
          if (watched.has(id) || row.origin==='subagent' || !Object.keys(row.retainedBy||{}).length) continue
          const binding=sessions.binding(id), source=binding?.eventSource
          if (!source) continue
          const stop=source.subscribe(safe('done',()=>{
            if (sessions.binding(id)!==binding) return
            for (const [kind,key] of soundDelta(id,source.getSnapshot().change)) if (fresh(key)) emit(kind,key)
          }))
          watched.set(id,{binding,stop})
        }
      })
      try { off.push(sessions.list.subscribe(sync)); sync() } catch { fault('done') }
      try {
        // Never alert on the initial snapshot, even after enabling sound mid-request.
        for (const key of soundPending(inputs.getSnapshot())) fresh(key)
        off.push(inputs.subscribe(safe('pending',()=>{
          for (const key of soundPending(inputs.getSnapshot())) if (fresh(key)) emit('pending',key)
        })))
      } catch { fault('pending') }
      return ()=>{
        live=false
        for (const stop of [...off,...Array.from(watched.values(),w=>w.stop)]) try { stop() } catch {}
        watched.clear()
      }
    }
    function createSounds(ctx,t) {
      const listeners=new Set(), key=soundStoreKey
      let prefs=soundPrefs(null), status='', active=true, player, cancelCheck, unlisten
      const missing=new Set()
      const notify=message=>{ status=message; for(const update of listeners) update() }
      function stop() { if(player) { player.pause(); player.removeAttribute('src'); player.load(); player=null } }
      async function play(kind) {
        let audio
        try {
          stop()
          const tone=prefs[kind].tone
          player=audio=new Audio(tone==='custom'?prefs.clip:TONES[tone])
          audio.volume=prefs.volume/100
          await audio.play()
          if (active && player===audio && status==='sndBlocked') notify('')
        } catch { if (active && (!audio || player===audio)) notify('sndBlocked') }
      }
      function ring(kind,eventKey) {
        if (!prefs[kind].enabled || !prefs.volume) return
        // A bounded, non-content fingerprint ledger coordinates same-origin tabs where locks are available.
        let hash=0
        for (const ch of eventKey) hash=(Math.imul(31,hash)+ch.charCodeAt(0))>>>0
        const claim=()=>{
          if (!active || !prefs.on || !prefs[kind].enabled || !prefs.volume) return
          try {
            const now=Date.now(), ledger=key+':recent'
            const recent=JSON.parse(localStorage.getItem(ledger)||'[]').filter(x=>now-x[1]>=0 && now-x[1]<60000)
            if (recent.some(x=>x[0]===hash)) return
            localStorage.setItem(ledger,JSON.stringify([...recent.slice(-47),[hash,now]]))
          } catch {}
          void play(kind)
        }
        if (globalThis.navigator?.locks?.request) navigator.locks.request(key,claim).catch(claim)
        else claim()
      }
      let sources
      function connect() {
        unlisten?.(); unlisten=null; missing.clear()
        if (!prefs.on || !sources) {
          if (!sources) for (const k of soundEvents) missing.add(k)
          stop(); return
        }
        unlisten=soundListen(sources.sessions,sources.inputs,ring,k=>{ if (!missing.has(k)) { missing.add(k); if(k==='done') missing.add('failed'); notify('') } })
      }
      function applyPrefs(value,message) {
        const before=prefs
        prefs=value
        if (before.on!==value.on || !value.on) connect()
        if (player && before.clip!==value.clip) stop()
        if (player) player.volume=value.volume/100
        notify(message)
      }
      function save(changes) {
        try {
          const raw=JSON.stringify({...prefs,...changes})
          localStorage.setItem(key,raw)
          applyPrefs(soundPrefs(raw),'sndSaved')
        } catch { notify('sndStore') }
      }
      function upload(file) {
        if (!file) return
        cancelCheck?.()
        if (!/\.(mp3|wav)$/i.test(file.name) || !file.size || file.size>soundLimit) return notify('sndBad')
        let audio,reader,timer,ended=false
        const finish=(clip,quiet)=>{
          if (ended) return
          ended=true; cancelCheck=null; clearTimeout(timer)
          if(reader?.readyState===1) reader.abort()
          if(audio) { audio.onloadedmetadata=audio.onerror=null; audio.removeAttribute('src'); audio.load() }
          if (!quiet && active) clip?save({clip}):notify('sndBad')
        }
        cancelCheck=()=>finish(null,true)
        notify('sndBusy')
        try {
          reader=new FileReader(); audio=new Audio(); timer=setTimeout(()=>finish(),15000)
          reader.onerror=()=>finish()
          reader.onload=()=>{
            if (ended) return
            const clip=reader.result
            audio.onerror=()=>finish()
            audio.onloadedmetadata=()=>finish(audio.duration>0 && audio.duration<=10 ? clip:null)
            audio.src=clip
          }
          reader.readAsDataURL(file.slice(0,file.size,/\.wav$/i.test(file.name)?'audio/wav':'audio/mpeg'))
        } catch { finish() }
      }
      ctx.inject(['sessions','uiSession'],sub=>{
        sub.effect(()=>{
          sources={sessions:sub.sessions,inputs:sub.uiSession.pendingInteractions}
          connect(); notify('')
          return ()=>{ sources=null; connect(); notify('') }
        },'tidy-reply: alert sources')
      })
      ctx.effect(()=>{
        const reload=e=>{ if(e.key===null || e.key===key) applyPrefs(soundPrefs(e.newValue),'') }
        try { prefs=soundPrefs(localStorage.getItem(key)) } catch { status='sndStore' }
        connect()
        window.addEventListener('storage',reload)
        return ()=>{ active=false; window.removeEventListener('storage',reload); unlisten?.(); cancelCheck?.(); stop(); listeners.clear() }
      },'tidy-reply: optional local alerts')
      function Page() {
        const [,update]=React.useReducer(n=>n+1,0)
        React.useEffect(()=>{ listeners.add(update); return ()=>listeners.delete(update) },[])
        const names={done:'sndDone',pending:'sndPending',failed:'sndFailed'}
        const tones={done:'sndCrystal',pending:'sndKnock',failed:'sndLow',custom:'sndMine'}
        function toggle(label,on,fn,disabled=false) {
          return h('button',{type:'button',role:'switch','aria-checked':on,'aria-label':label,disabled,onClick:fn},h('span'))
        }
        return h(React.Fragment,null,
          h('div',{className:'trp-card'},
            h('div',{className:'trp-row'},h('strong',null,t('sndMain')),toggle(t('sndMain'),prefs.on,()=>save({on:!prefs.on}))),
            h('label',{className:'trp-row'},t('sndVolume')+' '+prefs.volume+'%',h('input',{type:'range',min:0,max:100,step:5,value:prefs.volume,onChange:e=>save({volume:+e.target.value})}))),
          h('small',null,t('sndLocal')),
          h('div',{className:'trp-card'},soundEvents.map(k=>{
            const label=t(names[k]),item=prefs[k], set=patch=>save({[k]:{...prefs[k],...patch}})
            return h('div',{className:'trp-row',key:k,style:{flexWrap:'wrap'}},
              h('div',null,label,missing.has(k)&&h('small',null,t('sndMissing'))),
              h('div',{className:'trp-tools'},h('select',{'aria-label':label+' · '+t('sndSelect'),value:item.tone,onChange:e=>set({tone:e.target.value})},
                Object.keys(tones).filter(x=>x!=='custom'||prefs.clip).map(x=>h('option',{key:x,value:x},t(tones[x])))),
                h('button',{type:'button','aria-label':label+' · '+t('sndPreview'),onClick:()=>play(k)},t('sndPreview')),
                toggle(label,item.enabled,()=>set({enabled:!item.enabled}),missing.has(k))))
          })),
          h('div',{className:'trp-card trp-tools'},h('label',null,t('sndFile'),h('input',{type:'file',style:{display:'block',maxWidth:'100%'},accept:'.mp3,.wav',onChange:e=>{const f=e.target.files?.[0];e.target.value='';upload(f)}})),
            prefs.clip&&h('button',{type:'button',onClick:()=>{cancelCheck?.();save({clip:''})}},t('sndClear'))),
          h('small',{role:'status'},status?t(status):''))
      }
      return {Page}
    }

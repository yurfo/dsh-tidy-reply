window.__ModuleLoader__.load({
  id: 'dsh-tidy-reply',
  factory(require) {
    const React = require('react')
    const { createElement: h, useCallback, useState, useRef, useSyncExternalStore } = React
    const id = 'dsh-tidy-reply'
    // @version
    // @shared
    // @sound
    // @preferences
    const copy = {
      replyTab:['回答偏好','Replies'],sourceTab:['信息溯源','Sources'],audioTab:['提示音','Sounds'],
      otherDraft:['回答与溯源还有未保存的草稿，请返回对应页面保存。','Return to Replies or Sources to save pending changes.'],
      audioUnavailable:['当前客户端无法加载提示音，回答偏好仍可使用。','Sound is unavailable here. Reply preferences remain available.'],
      length:['回答详略','Detail'],short:['简短·轻量','Brief · Light'],normal:['适中','Balanced'],long:['详细','Detailed'],
      sources:['引用要求','Source policy'],off:['随宿主','Host default'],auto:['智能','When relevant'],strict:['严格','Strict'],
      citation:['来源展示','Source display'],adaptive:['自动','Automatic'],numbered:['详细','Detailed'],compact:['精简','Compact'],
      sourceHelp:['智能按需标注，严格逐项关联重要事实。仅引导模型，不接管检索。','Cite when relevant or link each key fact in Strict mode. Guidance only; retrieval stays with the agent.'],
      adaptiveHelp:['优先沿用原生引用，否则在相关内容旁标注短链接或文档名。','Prefer native citations, otherwise add short links or document names inline.'],
      compactHelp:['在文末合并来源，只保留必要链接或文档定位。','Group essential links or document references at the end.'],
      numberedHelp:['正文编号，文末列出来源和已知日期。','Numbered references with sources and known dates at the end.'],
      offHelp:['由宿主决定是否引用，插件不添加溯源要求。','The host controls citations. No extra citation guidance is added.'],
      more:['更多设置','More options'],md:['导出通用规则','Export rules'],skill:['导出 Skill','Export Skill'],
      privacy:['导出包含当前草稿的评分标准和补充文字，请勿分享隐私。声音偏好仅限本机，不随文件导出。','Exports may include your rubric and custom text. Review before sharing. Device audio settings are excluded.'],
      title: ['清晰回答 Pro','Tidy Reply Pro'],
      back: ['返回对话','Back to chat'],
      replyEnabled: ['回答排版与溯源','Reply formatting and sources'],
      stateOn: ['开','On'],stateOff: ['关','Off'],
      switchOn: ['已开启 · 下次回答会使用你的偏好，提示音单独设置。','On · Applies to the next reply. Local sounds are independent.'],
      switchOff: ['已暂停 · 保留偏好，不再发送排版与溯源规则。本机提示音不受影响。','Paused · Your settings are saved. No formatting or source instructions are sent. Local sounds are unchanged.'],
      switchDraft: ['请先保存或放弃草稿，再切换。','Save or discard your draft before switching.'],
      switchFailed: ['切换未成功，请核对当前状态后重试。','Could not switch. Check the current state and try again.'],
      switchUnavailable: ['请重启 DSH 并刷新页面以加载快捷开关。','Restart DSH and refresh the page to load this switch.'],
      requested: ['已请求下载，请查看浏览器下载记录。','Download requested. Check your browser’s downloads.'],
      exportLanguage: ['zh','en'],
      exportHint: ['Skill 和通用规则按界面语言导出，保留自定义文字原文。','Skills and rules use the interface language. Custom text stays as written.'],
      star: ['去 GitHub 点 Star','Star on GitHub'],
      starHint: ['在新标签页打开项目，登录 GitHub 后点击 Star 支持项目。','Open the repository in a new tab, sign in and select Star to support the project.'],
      intro: ['开启时，当前配置下的对话会将偏好发送给模型。请勿填写敏感信息。','When enabled, preferences go to the model in chats using this profile. Do not enter secrets.'],
      style: ['回答风格','Reply style'], simple: ['简约','Simple'], business: ['商务','Business'], pro: ['专业','Expert'], pretty: ['精美','Polished'], custom: ['自定义','Custom'],
      autoScene: ['自动适应对话场景','Adapt to the conversation'], sceneHint: ['引导模型区分闲聊、代码与数据分析。','Ask the model to distinguish chat, code and analysis.'],
      preview: ['排版预览','Layout preview'], simulated: ['固定示例，仅预览排版，不模拟详略、溯源或补充文字。','Layout sample only. Does not simulate detail, citations or custom text.'],
      sample: ['耳机续航对比','Headphone battery life'], product: ['型号','Model'], hours: ['续航','Battery'], evaluation: ['评分','Rating'],
      example: ['示例标准：每满 2 小时计 20%，最高 100%。','Sample rubric: 20% per full 2 hours, capped at 100%.'],
      importing: ['正在读取草稿…','Reading draft…'],
      'demo.simple': ['A 多用 2 小时。','A lasts 2 hours longer.'], 'demo.business': ['采购建议：若续航优先，选 A。','Recommendation: choose A if battery life comes first.'],
      'demo.pro': ['同等条件下，A 比 B 多 2 小时，提升 25%。','Under the same conditions, A lasts 2 hours longer than B (+25%).'], 'demo.pretty': ['长途出行选 A，路上多听 2 小时。','For long trips, A gives you 2 more hours of listening.'], 'demo.custom': ['A 续航 10 小时，B 续航 8 小时。','Battery life: 10 hours for A, 8 for B.'],
      layout: ['内容排版','Layout'], headings: ['分层加粗标题','Bold headings'], tables: ['紧凑表格','Compact tables'], emoji: ['装饰性 Emoji','Decorative emoji'], density: ['使用频率','Frequency'], low: ['少量','Low'], medium: ['适中','Medium'], high: ['丰富','High'],
      scoring: ['比较与评分','Comparisons'], ratings: ['有依据时逐项评分','Rate items when supported'], ratingStyle: ['展示方式','Display'], stars: ['星级','Stars'], bar: ['进度条','Bar'], percent: ['百分制','Percent'],
      criteria: ['评分标准','Rating criteria'], criteriaHint: ['留空时使用对话里的标准，依据不足时不打分。','Leave blank to use the chat rubric. Insufficient evidence means no rating.'],
      extra: ['补充排版偏好','Additional preferences'], extraHint: ['例如：每张表不超过四列。','Example: Keep tables to four columns or fewer.'],
      files: ['导入导出与重置','Import, export & reset'], import: ['导入 JSON','Import JSON'], export: ['导出 JSON','Export JSON'], reset: ['重置回答与溯源','Reset replies & sources'],
      safety: ['导入和重置会替换回答与溯源两页草稿，保存后生效。请检查导入的文字。','Import and reset replace both drafts. Review before saving.'],
      loading: ['正在读取配置…','Loading preferences…'], unavailable: ['无法读取配置，请确认插件已启用并刷新页面。','Preferences unavailable. Check that the plugin is enabled and refresh.'], denied: ['当前连接无权读取此配置。','This connection cannot read these settings.'], readOnly: ['当前连接仅可查看。','This connection is read-only.'],
      save: ['保存回答与溯源','Save replies & sources'], saving: ['正在保存…','Saving…'], saved: ['已保存','Saved'], draft: ['有未保存的更改','Unsaved changes'], discard: ['放弃更改','Discard changes'], conflict: ['其他窗口已更新设置。可先导出草稿，再放弃更改以加载新设置。','Preferences changed elsewhere. Export the draft if needed, then discard changes to load the latest settings.'],
      failed: ['未能保存，草稿已保留。请检查权限与连接后重试。','Could not save. Draft retained. Check access and connection, then retry.'],
      imported: ['已导入草稿，检查内容后再保存。','Draft imported. Review before saving.'], invalid: ['导入失败。请选择本插件导出的完整 JSON（不超过 32 KB）。','Import failed. Choose a complete JSON export from this plugin (32 KB max).'], downloadError: ['下载失败，请检查浏览器下载权限。','Download failed. Check download permissions.'], tooLong: ['文本超出长度限制，请缩短后保存。','Please shorten the text before saving.']
    }
    Object.assign(copy,soundCopy)
    const dict = i => Object.fromEntries(Object.entries(copy).map(([k,pair]) => [k,pair[i]]))
    function useSnapshot(store) {
      return useSyncExternalStore(useCallback(fn => store.subscribe(fn), [store]), () => store.getSnapshot())
    }
    const css = `
      .trp-pane{display:flex;flex-direction:column;gap:18px;min-width:0;width:100%;padding:8px 0;color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;line-height:1.55;overflow-wrap:anywhere;container-type:inline-size}
      .trp-pane *{box-sizing:border-box;min-width:0}.trp-pane h2,.trp-pane h3,.trp-pane p{margin:0}.trp-pane h2{font-size:18px;font-weight:550;line-height:28px}.trp-pane h3{font-size:13px;font-weight:550;margin-bottom:8px}
      .trp-pane small{display:block;color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:400;margin-top:3px}
      .trp-pane .trp-star{display:inline-flex;align-items:center;gap:6px;margin-inline-start:auto;min-height:36px;padding:5px 11px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;font-size:13px;color:inherit;text-decoration:none;background:var(--dsw-alias-bg-base)}
      .trp-pane .trp-star:hover,.trp-pane .trp-star:focus-visible{color:var(--dsw-alias-brand-primary);border-color:currentColor}.trp-pane .trp-star:focus-visible{outline:2px solid currentColor;outline-offset:2px}
      @container (max-width:420px){.trp-pane .trp-star{margin-inline-start:0;min-height:44px}}
      .trp-card{padding:0 16px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:14px}
      .trp-row,.trp-tools{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 0}.trp-row+.trp-row{border-top:1px solid var(--dsw-alias-border-l1)}
      .trp-tools{flex-wrap:wrap;justify-content:flex-start;gap:6px}.trp-pane button,.trp-pane select,.trp-pane textarea{font:inherit;font-size:13px;color:inherit;cursor:pointer;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);border-radius:9px;padding:6px 10px;max-width:100%}
      .trp-pane textarea{display:block;cursor:text;resize:vertical;width:100%;margin-top:8px;line-height:1.55}.trp-pane .trp-input{display:block}.trp-pane button:enabled:hover,.trp-pane button[aria-pressed=true]{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-base))}
      .trp-pane button:focus-visible,.trp-pane textarea:focus-visible,.trp-pane select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}.trp-pane :disabled{opacity:.55;cursor:default}
      .trp-pane button[role=switch]{position:relative;flex:none;padding:2px;width:36px;height:20px;border:none;border-radius:999px;background:var(--dsw-alias-label-secondary)}
      .trp-pane button[role=switch][aria-checked=true]{background:var(--dsw-alias-brand-primary)}.trp-pane button[role=switch] span{display:block;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-bg-base)}.trp-pane button[aria-checked=true] span{transform:translateX(16px)}
      .trp-pane .trp-demo{padding:14px 16px;background:var(--dsw-alias-bg-layer-2);font-size:13px}.trp-demo table{border-collapse:collapse;width:100%;font-size:13px;margin:6px 0;font-variant-numeric:tabular-nums}.trp-demo th,.trp-demo td{text-align:left;padding:5px 2px;border-bottom:1px solid var(--dsw-alias-border-l2)}.trp-demo .trp-score{color:var(--dsw-alias-brand-primary);font-size:12px}.trp-demo strong{font-size:15px;display:block;margin-bottom:4px}
      .trp-pane .trp-foot{position:sticky;bottom:0;background:var(--dsw-alias-bg-base);border-top:1px solid var(--dsw-alias-border-l1);justify-content:flex-end}.trp-foot span{margin-right:auto;flex:1 1 110px;font-size:12px}.trp-pane button.trp-save{font-weight:600;color:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary)}.trp-error{color:var(--dsw-alias-state-error-primary)}
      @container(max-width:340px){.trp-pane .trp-card{padding-inline:10px}.trp-pane button{padding-inline:7px}.trp-demo table{font-size:12px}}
    `
    function Preview({ c, t }) {
      const decorated = c.emoji && c.density !== 'low'
      const score = n => c.ratingStyle === 'stars' ? '⭐'.repeat(n)+'☆'.repeat(5-n) : c.ratingStyle === 'bar' ? '█'.repeat(2*n)+'░'.repeat(10-2*n)+` ${20*n}%` : `${20*n}%`
      const rows = [['A','10 h',5],['B','8 h',4]]
      const cells = (tag, vals) => vals.map((v,i) => h(tag,{key:i,className:i===2 && tag==='td'?'trp-score':undefined},v))
      return h('div',{className:'trp-card trp-demo'},
        c.headings && h('strong',null, c.emoji?'🎧 ':'',t('sample')),
        h('p',null, decorated?'💡 ':'',t('demo.'+c.style)),
        c.tables ? h('table',{'aria-label':t('sample')},
          h('thead',null,h('tr',null,cells('th',[t('product'),t('hours'),...(c.ratings?[t('evaluation')]:[])]))),
          h('tbody',null,rows.map(([a,b,n])=>h('tr',{key:a},cells('td',[a,b,...(c.ratings?[score(n)]:[])]))))) :
          rows.map(([a,b,n])=>h('p',{key:a},a,' · ',b,c.ratings?'  '+score(n):'')),
        c.ratings && h('small',null,decorated && c.density==='high'?'📏 ':'',t('example')),
        h('small',null,t('simulated')))
    }
    function Editor({ forms, writable, t, Logo, AudioPage }) {
      const [tab,setTab]=useState('replyTab')
      // The host's get() runs ensure() on first creation; ensure again on remount after a failed read.
      const form = React.useMemo(()=>forms.get(id),[forms])
      const mirror = React.useMemo(()=>forms.describe(),[forms])
      React.useEffect(()=>{void mirror.ensure()},[mirror])
      const snap = useSnapshot(form)
      const state = useSnapshot(mirror)
      const [edit,setEdit] = useState(null)
      const [downloadStatus,setDownloadStatus] = useState('')
      const [notice,say] = useState('')
      const [busy,setBusy] = useState(false)
      const [switchStatus,setSwitchStatus] = useState('')
      const file = useRef(null)
      if (snap.status !== 'ready' || !Number.isSafeInteger(snap.revision)) return h('p',{role:'status'},t(snap.status==='loading' && !state.error?'loading':'unavailable'))
      const c = edit?.draft ?? config(snap.value)
      const conflict = edit && edit.revision !== snap.revision && !busy
      const locked = !writable || !snap.writable || busy
      const enabled=replyState(snap)
      async function changeEnabled() {
        if (locked || edit || enabled===undefined) return
        setBusy(true); setSwitchStatus('saving'); say('')
        try { setSwitchStatus(await switchReplies(form,snap)?'':'switchFailed') }
        catch { setSwitchStatus('switchFailed') } finally { setBusy(false) }
      }
      const invalid = Object.keys(limits).some(k => c[k].length > limits[k])
      function stage(draft, reset=false, message='') {
        setSwitchStatus('')
        setEdit({ draft, revision:edit?.revision ?? snap.revision, reset })
        setDownloadStatus(''); say(message)
      }
      const update = (key,value) => stage({...c,[key]:value},edit?.reset)
      async function save() {
        if (locked || invalid || conflict || !edit) return
        setBusy(true); say('')
        try {
          const base = config(snap.base)
          const ops = keys.map(k => edit.reset && c[k]===base[k] ? {op:'unset',path:[k]} : {op:'set',path:[k],value:c[k]})
          if (await form.mutate(ops,edit.revision)) {setEdit(null); say('saved')} else say('failed')
        } catch {say('failed')} finally {setBusy(false)}
      }
      async function load(e) {
        const json = e.target.files?.[0]; e.target.value = ''
        if (!json || locked) return
        setBusy(true); say('importing')
        try {
          if (json.size>32768) throw Error()
          stage(config(JSON.parse(await json.text()),true),false,'imported')
        } catch {say('invalid')} finally {setBusy(false)}
      }
      function download(kind) {
        try {
          const link = document.createElement('a')
          const json=kind==='json'
          const render = t('exportLanguage')==='zh'?portable:portableEnglish
          const href = URL.createObjectURL(new Blob([json?JSON.stringify(c,null,2):render(c,kind==='skill')],{type:json?'application/json':'text/markdown;charset=utf-8'}))
          try {link.href=href;link.download=json?id+'.json':kind==='skill'?'SKILL.md':'tidy-reply.md';link.click()} finally {setTimeout(()=>URL.revokeObjectURL(href),1000)}
          setDownloadStatus('requested')
        } catch {setDownloadStatus('downloadError')}
      }
      const button = (label,onClick,props={})=>h('button',{type:'button',disabled:locked,onClick,...props},t(label))
      const toggle = k => h('div',{className:'trp-row'},h('div',null,t(k),k==='autoScene'&&h('small',null,t('sceneHint'))),h('button',{type:'button',role:'switch','aria-checked':c[k],'aria-label':t(k),disabled:locked,onClick:()=>update(k,!c[k])},h('span')))
      const select = k => h('label',{className:'trp-row'},t(k),h('select',{value:c[k],disabled:locked,onChange:e=>update(k,e.target.value)},choices[k].map(v=>h('option',{key:v,value:v},t(v)))))
      const text = k=>h('label',{className:'trp-row trp-input'},t(k),h('small',null,t(k+'Hint')),h('textarea',{rows:2,value:c[k],disabled:locked,maxLength:limits[k],onChange:e=>update(k,e.target.value)}),h('small',null,`${c[k].length} / ${limits[k]}`))
      const group = (k,...items)=>h('section',null,h('h3',null,t(k)),h('div',{className:'trp-card'},...items))
      const message = busy?(notice==='importing'?'importing':'saving'):conflict?'conflict':invalid?'tooLong':locked?'readOnly':notice || (edit?'draft':'')
      return h('div',{className:'trp-pane'},h('style',null,css),
        h('header',null,h('div',{style:{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'4px 10px'}},
          h('h2',{style:{display:'flex',alignItems:'center',gap:10}},h(Logo,{size:36}),t('title')),
          h('span',{style:{fontSize:12,lineHeight:'20px',whiteSpace:'nowrap',border:'1px solid currentColor',borderRadius:12,paddingInline:8}},'v'+pluginVersion),
          h('a',{className:'trp-star',href:'https://github.com/yurfo/dsh-tidy-reply',target:'_blank',rel:'noopener noreferrer',title:t('starHint'),'aria-label':t('star')+' · '+t('starHint')},
            h('span',{'aria-hidden':true,style:{fontSize:18,lineHeight:1}},'☆'),t('star'),h('span',{'aria-hidden':true},'↗'))),h('small',null,t('intro'))),
        h('div',{className:'trp-card'},h('div',{className:'trp-row'},
          h('div',null,h('strong',null,t('replyEnabled')),
            h('small',{role:'status'},t(enabled===undefined?'switchUnavailable':enabled?'switchOn':'switchOff')),
            (switchStatus || edit) && h('small',{role:'status',className:switchStatus==='switchFailed'?'trp-error':undefined},t(edit?'switchDraft':switchStatus))),
          enabled!==undefined && h('button',{type:'button',role:'switch','aria-label':t('replyEnabled'),'aria-checked':enabled,disabled:locked||!!edit,onClick:changeEnabled},h('span')))),
        h('div',{className:'trp-tools',role:'group','aria-label':t('title')},['replyTab','sourceTab','audioTab'].map(k=>button(k,()=>setTab(k),{key:k,disabled:busy,'aria-pressed':tab===k}))),
        tab==='audioTab'?h(React.Fragment,null,edit&&h('small',{role:'status'},t('otherDraft')),h(AudioPage)):h(React.Fragment,null,
        tab==='sourceTab'?group('sourceTab',select('sources'),c.sources!=='off'&&select('citation'),h('div',{style:{paddingBlock:12}},c.sources!=='off'&&h('p',null,t('sourceHelp')),h('small',{'aria-live':'polite'},t(c.sources==='off'?'offHelp':c.citation+'Help')))):h(React.Fragment,null,
        group('style',h('div',{className:'trp-tools',role:'group','aria-label':t('style')},choices.style.map(v=>button(v,()=>update('style',v),{key:v,'aria-pressed':c.style===v}))),select('length'),toggle('autoScene'),c.style==='custom'&&text('extra')),
        group('layout',toggle('headings'),toggle('tables'),toggle('emoji'),c.emoji&&select('density')),
        group('scoring',toggle('ratings'),c.ratings&&select('ratingStyle'),c.ratings&&text('criteria')),
        c.style!=='custom'&&h('details',null,h('summary',null,t('more')),text('extra')),
        h('details',null,h('summary',null,t('preview')),h(Preview,{c,t}))),
        h('details',null,h('summary',null,t('files')),h('small',null,t('safety')),h('small',null,t('exportHint')),h('small',{role:'status',className:downloadStatus==='downloadError'?'trp-error':undefined},downloadStatus&&t(downloadStatus)),h('small',null,t('privacy')),h('div',{className:'trp-tools'},h('input',{ref:file,hidden:true,type:'file',accept:'.json,application/json',onChange:load}),button('import',()=>file.current.click()),button('export',()=>download('json'),{disabled:busy}),button('md',()=>download('md'),{disabled:busy}),button('skill',()=>download('skill'),{disabled:busy}),button('reset',()=>stage(config(snap.base),true))))),
        tab!=='audioTab'&&h('footer',{className:'trp-tools trp-foot'},h('span',{role:'status',className:['conflict','failed','invalid','downloadError','tooLong'].includes(message)?'trp-error':undefined},message && t(message)),
          edit && button('discard',()=>{setEdit(null);say('')},{disabled:busy}),button('save',save,{className:'trp-save',disabled:locked||!edit||!!conflict||invalid})))
    }
    return {
      inject:['slots','locale','configForms','theme','layout'],
      apply(ctx) {
        ctx.effect(()=>ctx.locale.register(id,{zh:dict(0),en:dict(1)}))
        const t = ctx.locale.bind(id)
        let AudioPage
        try { AudioPage=createSounds(ctx,t).Page } catch { AudioPage=()=>h('p',null,t('audioUnavailable')) }
        function Logo({size=20}) {
          const dark=useSyncExternalStore(useCallback(fn=>ctx.on('theme/change',()=>fn()),[]),()=>ctx.theme.getTheme().active.colorScheme)==='dark'
          return h('svg',{width:size,height:size,viewBox:'0 0 100 100','aria-hidden':true},
            h('rect',{x:2,y:2,width:96,height:96,rx:23,stroke:dark?'#5077bf':'#a3cefa',strokeWidth:2,fill:dark?'#0a205e':'#e2f2ff'}),
            ...['#008aff','#9144ff','#00cbe8'].map((fill,i)=>h('rect',{key:i,x:12,y:17+23*i,width:72-i*19,height:18,rx:9,fill})),
            h('path',{d:'M51 68l11 11 26-26',fill:'none',stroke:dark?'#fff':'#1039ed',strokeWidth:14,strokeLinecap:'round',strokeLinejoin:'round'}))
        }
        function Panel({useRemoteAccess}) {
          useSnapshot(ctx.locale)
          const read = useRemoteAccess('settings/describe')
          const write = useRemoteAccess('settings/mutate')
          if (!read) return h('p',null,t('denied'))
          return h(Editor,{forms:ctx.configForms,writable:write,t,Logo,AudioPage})
        }
        function SidebarIcon({size=18}) {
          return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
            h('path',{d:'M3 5h18M3 11h12M3 17h6m3 0 3 3 6-7'}))
        }
        function StateLabel() {
          useSnapshot(ctx.locale)
          const form=React.useMemo(()=>ctx.configForms.get(id),[])
          const enabled=replyState(useSnapshot(form))
          if (enabled===undefined) return null
          return h('span',{style:{fontSize:12,color:enabled?'var(--dsw-alias-brand-primary)':'var(--dsw-alias-label-secondary)'}},t(enabled?'stateOn':'stateOff'))
        }
        function SidebarState({wide,useRemoteAccess}) {
          const read=useRemoteAccess('settings/describe')
          return wide && read ? h(StateLabel) : null
        }
        function MainPanel(props) {
          useSnapshot(ctx.locale)
          return h('section',{'aria-label':t('title'),style:{height:'100%',minHeight:0,width:'100%',minWidth:0,overflowY:'auto',color:'var(--dsw-alias-label-primary)'}},
            h('div',{style:{maxWidth:800,marginInline:'auto',padding:'20px clamp(16px,4vw,40px) 36px'}},
              h('button',{type:'button',onClick:()=>ctx.layout.selectPanel(null),style:{font:'inherit',fontSize:13,padding:'8px 0',background:'none',border:0,color:'var(--dsw-alias-label-secondary)',cursor:'pointer'}},'← ',t('back')),
              h(Panel,props)))
        }
        ctx.slots.inject('main',()=>ctx.slots.register({name:'main',key:id},MainPanel))
        ctx.slots.inject('sidebar.panellist',()=>ctx.slots.register({name:'sidebar.panellist',id,order:25,label:()=>t('title')},SidebarIcon))
        ctx.slots.inject('sidebar.panellist.trailing',()=>ctx.slots.register({name:'sidebar.panellist.trailing',id},SidebarState))
        // The Plugins page can be present without the legacy Settings section factory.
        ctx.slots.inject('plugins.bundle.config',()=>ctx.slots.register({name:'plugins.bundle.config',key:id},Panel))
        ctx.slots.inject('settings.section',()=>ctx.slots.register({name:'settings.section',id,order:36,label:()=>t('title')},Panel))
        ctx.slots.inject('settings.section.icon',()=>ctx.slots.register({name:'settings.section.icon',id},Logo))
      }
    }
  }
})

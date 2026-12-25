window.__ModuleLoader__.load({
  id: 'dsh-tidy-reply',
  factory(require) {
    const React = require('react')
    const { createElement: h, useCallback, useState, useRef, useSyncExternalStore } = React
    const id = 'dsh-tidy-reply'
    const defaults = { headings: true, tables: true, ratings: true, emoji: true, criteria: '', extra: '', style: 'pretty', autoScene: true, ratingStyle: 'stars', density: 'medium' }
    const keys = Object.keys(defaults)
    const choices = { style: ['simple','business','pro','pretty','custom'], ratingStyle: ['stars','bar','percent'], density: ['low','medium','high'] }
    const limits = { criteria: 500, extra: 1000 }
    const copy = {
      title: ['清晰回答 Pro','Tidy reply Pro'],
      intro: ['保存后应用于当前配置下的对话。偏好会发送给模型，请勿填写敏感信息。','Saved preferences apply to chats in this profile and go to the model. Do not enter secrets.'],
      style: ['回答风格','Reply style'], simple: ['简约','Simple'], business: ['商务','Business'], pro: ['专业','Expert'], pretty: ['精美','Polished'], custom: ['自定义','Custom'],
      autoScene: ['自动适应对话场景','Adapt to the conversation'], sceneHint: ['引导模型区分闲聊、代码与数据分析。','Ask the model to distinguish chat, code and analysis.'],
      preview: ['即时预览','Live preview'], simulated: ['本地示例，不调用模型。场景判断及自定义文字不参与模拟。','Local example only. No model calls, scene detection or custom text interpretation.'],
      sample: ['耳机续航对比','Headphone battery life'], product: ['型号','Model'], hours: ['续航','Battery'], evaluation: ['评分','Rating'],
      example: ['示例标准：每满 2 小时计 20%，最高 100%。','Sample rubric: 20% per full 2 hours, capped at 100%.'],
      importing: ['正在读取草稿…','Reading draft…'],
      'demo.simple': ['A 多用 2 小时。','A lasts 2 hours longer.'], 'demo.business': ['采购建议：若续航优先，选 A。','Recommendation: choose A if battery life comes first.'],
      'demo.pro': ['同等条件下，A 比 B 多 2 小时，提升 25%。','Under the same conditions, A lasts 2 hours longer than B (+25%).'], 'demo.pretty': ['长途出行选 A，路上多听 2 小时。','For long trips, A gives you 2 more hours of listening.'], 'demo.custom': ['A 续航 10 小时，B 续航 8 小时。','Battery life: 10 hours for A, 8 for B.'],
      layout: ['内容排版','Layout'], headings: ['分层加粗标题','Bold headings'], tables: ['紧凑表格','Compact tables'], emoji: ['装饰性 Emoji','Decorative emoji'], density: ['使用频率','Frequency'], low: ['少量','Low'], medium: ['适中','Medium'], high: ['丰富','High'],
      scoring: ['比较与评分','Comparisons'], ratings: ['有依据时逐项评分','Rate items when supported'], ratingStyle: ['展示方式','Display'], stars: ['星级','Stars'], bar: ['进度条','Bar'], percent: ['百分制','Percent'],
      criteria: ['评分标准','Rating criteria'], criteriaHint: ['留空时使用对话里的标准，依据不足时不打分。','Leave blank to use the chat rubric. Insufficient evidence means no rating.'],
      extra: ['补充排版偏好','Additional preferences'], extraHint: ['例如：每张表不超过四列。','Example: Keep tables to four columns or fewer.'],
      files: ['配置管理','Manage preferences'], import: ['导入 JSON','Import JSON'], export: ['导出 JSON','Export JSON'], reset: ['恢复默认','Reset defaults'],
      safety: ['导入和重置只改草稿。保存前请检查导入的文字；导出包含当前草稿的全部字段。','Import and reset only change the draft. Review imported text before saving. Exports include all draft fields.'],
      loading: ['正在读取配置…','Loading preferences…'], unavailable: ['无法读取配置，请确认插件已启用并刷新页面。','Preferences unavailable. Check that the plugin is enabled and refresh.'], denied: ['当前连接无权读取此配置。','This connection cannot read these settings.'], readOnly: ['当前连接仅可查看。','This connection is read-only.'],
      save: ['保存设置','Save changes'], saving: ['正在保存…','Saving…'], saved: ['已保存','Saved'], draft: ['有未保存的更改','Unsaved changes'], discard: ['放弃更改','Discard changes'], conflict: ['其他窗口已更新设置。可先导出草稿，再放弃更改以加载新设置。','Preferences changed elsewhere. Export the draft if needed, then discard changes to load the latest settings.'],
      failed: ['未能保存，草稿已保留。请检查权限与连接后重试。','Could not save. Draft retained. Check access and connection, then retry.'],
      imported: ['已导入草稿，检查内容后再保存。','Draft imported. Review before saving.'], invalid: ['导入失败。请选择本插件导出的完整 JSON（不超过 32 KB）。','Import failed. Choose a complete JSON export from this plugin (32 KB max).'], downloadError: ['下载失败，请检查浏览器下载权限。','Download failed. Check download permissions.'], tooLong: ['文本超出长度限制，请缩短后保存。','Please shorten the text before saving.']
    }
    const dict = i => Object.fromEntries(Object.entries(copy).map(([k,pair]) => [k,pair[i]]))
    function config(value, strict = false) {
      if (strict && (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== keys.length)) throw Error()
      const result = {}
      for (const k of keys) {
        const item = value?.[k]
        if (typeof item !== typeof defaults[k] || (choices[k] && !choices[k].includes(item)) || (limits[k] && item.length > limits[k])) {
          if (strict) throw Error()
          result[k] = typeof item === 'string' && limits[k] ? item : defaults[k]
        } else result[k] = item
      }
      return result
    }
    function useSnapshot(store) {
      return useSyncExternalStore(useCallback(fn => store.subscribe(fn), [store]), () => store.getSnapshot())
    }
    const css = `
      .trp-pane{display:flex;flex-direction:column;gap:18px;min-width:0;width:100%;padding:8px 0;color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;line-height:1.55;overflow-wrap:anywhere;container-type:inline-size}
      .trp-pane *{box-sizing:border-box;min-width:0}.trp-pane h2,.trp-pane h3,.trp-pane p{margin:0}.trp-pane h2{font-size:18px;font-weight:550;line-height:28px}.trp-pane h3{font-size:13px;font-weight:550;margin-bottom:8px}
      .trp-pane small{display:block;color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:400;margin-top:3px}
      .trp-card{padding:0 16px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:14px}
      .trp-row,.trp-tools{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 0}.trp-row+.trp-row{border-top:1px solid var(--dsw-alias-border-l1)}
      .trp-tools{flex-wrap:wrap;justify-content:flex-start;gap:6px}.trp-pane button,.trp-pane select,.trp-pane textarea{font:inherit;font-size:13px;color:inherit;cursor:pointer;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);border-radius:9px;padding:6px 10px;max-width:100%}
      .trp-pane textarea{display:block;cursor:text;resize:vertical;width:100%;margin-top:8px;line-height:1.55}.trp-pane .trp-input{display:block}.trp-pane button:enabled:hover,.trp-pane select:hover{border-color:var(--dsw-alias-brand-primary)}.trp-pane button[aria-pressed=true]{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-base))}
      .trp-pane button:focus-visible,.trp-pane textarea:focus-visible,.trp-pane select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}.trp-pane :disabled{opacity:.55;cursor:default}
      .trp-pane button[role=switch]{position:relative;flex:none;padding:2px;width:36px;height:20px;border:none;border-radius:999px;background:var(--dsw-alias-label-secondary)}
      .trp-pane button[role=switch][aria-checked=true]{background:var(--dsw-alias-brand-primary)}.trp-pane button[role=switch] span{display:block;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-bg-base)}.trp-pane button[aria-checked=true] span{transform:translateX(16px)}
      .trp-pane .trp-demo{padding:14px 16px;background:var(--dsw-alias-bg-layer-2);font-size:13px}.trp-demo table{border-collapse:collapse;width:100%;font-size:13px;margin:6px 0;font-variant-numeric:tabular-nums}.trp-demo th,.trp-demo td{text-align:left;padding:5px 2px;border-bottom:1px solid var(--dsw-alias-border-l2)}.trp-demo .trp-score{color:var(--dsw-alias-brand-primary);font-size:12px}.trp-demo strong{font-size:15px;display:block;margin-bottom:4px}
      .trp-pane .trp-foot{position:sticky;bottom:0;background:var(--dsw-alias-bg-base);border-top:1px solid var(--dsw-alias-border-l1);justify-content:flex-end}.trp-foot span{margin-right:auto;flex:1 1 110px;font-size:12px}.trp-pane button.trp-save{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);border-color:var(--dsw-alias-brand-primary)}.trp-error{color:var(--dsw-alias-state-error-primary)}
      @container(max-width:340px){.trp-pane .trp-card{padding-inline:10px}.trp-pane button,.trp-pane select{padding-inline:7px}.trp-demo table{font-size:12px}}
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
    function Editor({ forms, writable, t, Logo }) {
      // The host's get() runs ensure() on first creation; ensure again on remount after a failed read.
      const form = React.useMemo(()=>forms.get(id),[forms])
      const mirror = React.useMemo(()=>forms.describe(),[forms])
      React.useEffect(()=>{void mirror.ensure()},[mirror])
      const snap = useSnapshot(form)
      const state = useSnapshot(mirror)
      const [edit,setEdit] = useState(null)
      const [notice,say] = useState('')
      const [busy,setBusy] = useState(false)
      const file = useRef(null)
      if (snap.status !== 'ready' || !Number.isSafeInteger(snap.revision)) return h('p',{role:'status'},t(snap.status==='loading' && !state.error?'loading':'unavailable'))
      const c = edit?.draft ?? config(snap.value)
      const conflict = edit && edit.revision !== snap.revision && !busy
      const locked = !writable || !snap.writable || busy
      const invalid = Object.keys(limits).some(k => c[k].length > limits[k])
      function stage(draft, reset=false, message='') {
        setEdit({ draft, revision:edit?.revision ?? snap.revision, reset })
        say(message)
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
      function download() {
        try {
          const link = document.createElement('a')
          const href = URL.createObjectURL(new Blob([JSON.stringify(c,null,2)],{type:'application/json'}))
          try {link.href=href;link.download=id+'.json';link.click()} finally {setTimeout(()=>URL.revokeObjectURL(href),1000)}
        } catch {say('downloadError')}
      }
      const button = (label,onClick,props={})=>h('button',{type:'button',disabled:locked,onClick,...props},t(label))
      const toggle = k => h('div',{className:'trp-row'},h('div',null,t(k),k==='autoScene'&&h('small',null,t('sceneHint'))),h('button',{type:'button',role:'switch','aria-checked':c[k],'aria-label':t(k),disabled:locked,onClick:()=>update(k,!c[k])},h('span')))
      const select = k => h('label',{className:'trp-row'},t(k),h('select',{value:c[k],disabled:locked,onChange:e=>update(k,e.target.value)},choices[k].map(v=>h('option',{key:v,value:v},t(v)))))
      const text = k=>h('label',{className:'trp-row trp-input'},t(k),h('small',null,t(k+'Hint')),h('textarea',{rows:2,value:c[k],disabled:locked,maxLength:limits[k],onChange:e=>update(k,e.target.value)}),h('small',null,`${c[k].length} / ${limits[k]}`))
      const group = (k,...items)=>h('section',null,h('h3',null,t(k)),h('div',{className:'trp-card'},...items))
      const message = busy?(notice==='importing'?'importing':'saving'):conflict?'conflict':invalid?'tooLong':locked?'readOnly':notice || (edit?'draft':'')
      return h('div',{className:'trp-pane'},h('style',null,css),
        h('header',null,h('h2',{style:{display:'flex',alignItems:'center',gap:10}},h(Logo,{size:36}),t('title')),h('small',null,t('intro'))),
        group('style',h('div',{className:'trp-tools',role:'group','aria-label':t('style')},choices.style.map(v=>button(v,()=>update('style',v),{key:v,'aria-pressed':c.style===v}))),toggle('autoScene'),c.style==='custom'&&text('extra')),
        h('section',null,h('h3',null,t('preview')),h(Preview,{c,t})),
        group('layout',toggle('headings'),toggle('tables'),toggle('emoji'),c.emoji&&select('density')),
        group('scoring',toggle('ratings'),c.ratings&&select('ratingStyle'),c.ratings&&text('criteria')),
        c.style!=='custom'&&h('div',{className:'trp-card'},text('extra')),
        group('files',h('div',{className:'trp-tools'},h('input',{ref:file,hidden:true,type:'file',accept:'.json,application/json',onChange:load}),button('import',()=>file.current.click()),button('export',download,{disabled:busy}),button('reset',()=>stage(config(snap.base),true)),h('small',null,t('safety')))),
        h('footer',{className:'trp-tools trp-foot'},h('span',{role:'status',className:['conflict','failed','invalid','downloadError','tooLong'].includes(message)?'trp-error':undefined},message && t(message)),
          edit && button('discard',()=>{setEdit(null);say('')},{disabled:busy}),button('save',save,{className:'trp-save',disabled:locked||!edit||!!conflict||invalid})))
    }
    return {
      inject:['slots','locale','configForms','theme'],
      apply(ctx) {
        ctx.effect(()=>ctx.locale.register(id,{zh:dict(0),en:dict(1)}))
        const t = ctx.locale.bind(id)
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
          return h(Editor,{forms:ctx.configForms,writable:write,t,Logo})
        }
        ctx.slots.inject('settings.section',()=>ctx.slots.register({name:'settings.section',id,order:36,label:()=>t('title')},Panel))
        ctx.slots.inject('settings.section.icon',()=>ctx.slots.register({name:'settings.section.icon',id},Logo))
      }
    }
  }
})

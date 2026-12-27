    const defaults = { headings: true, tables: true, ratings: true, emoji: true, criteria: '', extra: '', style: 'pretty', autoScene: true, ratingStyle: 'stars', density: 'medium' }
    const legacy = Object.keys(defaults)
    Object.assign(defaults,{length:'normal',sources:'auto',citation:'adaptive'})
    const keys = Object.keys(defaults)
    // The live pause switch is profile state, not part of imported or exported preferences.
    function replyState(snap) {
      if (snap.status==='ready' && typeof snap.value?.replyEnabled==='boolean') return snap.value.replyEnabled
    }
    async function switchReplies(form,snap) {
      const current=replyState(snap)
      if (current===undefined || !snap.writable || !Number.isSafeInteger(snap.revision)) return false
      return form.mutate([{op:'set',path:['replyEnabled'],value:!current}],snap.revision)
    }
    const choices = { style: ['simple','business','pro','pretty','custom'], ratingStyle: ['stars','bar','percent'], density: ['low','medium','high'] }
    const limits = { criteria: 500, extra: 1000 }
    Object.assign(choices,{length:['short','normal','long'],sources:['off','auto','strict'],citation:['adaptive','compact','numbered']})
    function config(value, strict = false) {
      if(strict && value && legacy.every(k=>Object.hasOwn(value,k)) && Object.keys(value).length===legacy.length) value={...defaults,...value}
      if (strict && (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== keys.length || keys.some(k=>!Object.hasOwn(value,k)))) throw Error()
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
export {config,defaults,legacy,replyState,switchReplies}

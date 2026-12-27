import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {portableEnglish} from './src/portable-en.mjs'
import {portable} from './rules.js'
import {defaults} from './src/preferences.js'
const text=file=>readFileSync(new URL(file,import.meta.url),'utf8')
test('both portable languages are current and share one skill id',()=>{
  for(const [dir,render] of [['portable',portableEnglish],['portable/zh-CN',portable]]){
    const skill=text(`${dir}/tidy-reply/SKILL.md`)
    assert.equal(skill,render(defaults,true))
    assert.match(skill,/^---\nname: tidy-reply\ndescription: .+\n---\n/)
    assert.equal(text(`${dir}/tidy-reply.md`),render(defaults))
    if(render===portableEnglish)assert.doesNotMatch(skill,/\p{Script=Han}/u)
  }
})
test('English export respects preferences without translating user content',()=>{
  for(const style of ['simple','business','pro','pretty','custom'])for(const citation of ['adaptive','compact','numbered']){
    const c={...defaults,style,citation,extra:'保留原文 $&',criteria:'每项 10 points'}
    const out=portableEnglish(c,true)
    assert.ok(out.includes(c.extra)&&out.includes(c.criteria))
    assert.match(out,/left-aligned/)
    assert.doesNotMatch(out,/undefined/)
    assert.doesNotMatch(portableEnglish({...c,sources:'off',tables:false,ratings:false}),/sources at the end|knowledge base|每项|Markdown tables|⭐/)
  }
})
test('short English export is lighter and keeps the verification guard',()=>{
  const normal=portableEnglish(defaults,true)
  const short=portableEnglish({...defaults,length:'short'},true)
  assert.ok(short.length<normal.length*0.85,`short ${short.length} vs normal ${normal.length}`)
  for(const term of ['Verify first','do not judge before the work is done','output only the requested result','Brief: keep only conclusions']) assert.ok(short.includes(term),term)
  assert.doesNotMatch(short,/\p{Script=Han}/u)
  assert.doesNotMatch(portableEnglish({...defaults,length:'short',sources:'off'},true),/knowledge-base|Prefer native citations/)
})
test('client bundles English exporter and both translated settings and sound labels',()=>{
  const s=text('src/settings.js'),snd=text('sound.inc.js')
  const dict=Function(snd.slice(0,snd.indexOf('const soundEvents'))+s.slice(s.indexOf('const copy ='),s.indexOf('const dict ='))+';return copy')()
  for(const [key,pair] of Object.entries(dict)){
    assert.equal(pair.length,2,key); assert.ok(pair.every(v=>v.trim()),key)
    assert.doesNotMatch(pair[1],/\p{Script=Han}/u,key)
  }
  assert.deepEqual(dict.exportLanguage,['zh','en'])
  assert.equal(dict.title[1],JSON.parse(text('locale/en.json')).meta.title)
  assert.ok(text('client.js').includes(portableEnglish.toString()))
  assert.ok(dict.sndMain)
})

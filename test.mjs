import test from 'node:test'
import assert from 'node:assert/strict'
import { Config, buildRules, apply } from './index.js'

test('default preferences and missing evidence', () => {
  const rules = buildRules(Config({}))
  for (const term of ['## **标题**','Markdown 表格','⭐','暂不评级','待补充','单项','机器可读']) assert.ok(rules.includes(term))
})
test('disabled preferences omit the rubric', () => {
  const rules = buildRules(Config({ratings:false, criteria:'sample', emoji:false, tables:false, headings:false}))
  assert.doesNotMatch(rules,/⭐|sample|Markdown 表格|##/)
  assert.match(rules,/不添加装饰性/)
})
test('custom fields and cleanup', () => {
  let section, cleanup
  apply({effect(fn){cleanup=fn()},systemPrompt:{section(s){section=s;return ()=>{section=null}}}},Config({criteria:'每满两小时一星',extra:'最多 {{n}} 列'}))
  assert.match(section.text(),/每满两小时一星/)
  assert.ok(section.text().includes('{{n}}'))
  assert.equal(section.interpolate,false)
  assert.ok(!section.complete)
  cleanup()
  assert.equal(section,null)
})
test('live preferences and preset coverage',()=>{
  const c=Config({autoScene:false});let current='simple';c.style={get:()=>current}
  let render;apply({effect:fn=>fn(),systemPrompt:{section:s=>{render=s.text;return ()=>{}}}},c)
  for(const [name,label] of Object.entries({simple:'简约',pretty:'精美',pro:'专业',business:'商务',custom:'自定义'})){
    current=name;assert.ok(render().includes(label));assert.ok(!render().includes('根据问题调整'))
  }
})
test('rating formats, density and validation',()=>{
  for(const [ratingStyle,label] of Object.entries({stars:'⭐',bar:'█',percent:'百分制'})) assert.ok(buildRules(Config({ratingStyle})).includes(label))
  for(const [density,label] of Object.entries({low:'至多',medium:'适度',high:'每节标题'})) assert.ok(buildRules(Config({density})).includes(label))
  assert.throws(()=>Config({style:'unknown'}));assert.throws(()=>Config({extra:'a'.repeat(1001)}));assert.throws(()=>Config({criteria:'x'.repeat(501)}))
})

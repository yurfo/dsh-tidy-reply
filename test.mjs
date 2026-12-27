import test from 'node:test'
import assert from 'node:assert/strict'
import { Config, buildRules, apply } from './index.js'
import {portable} from './rules.js'
import {config,defaults,legacy,replyState,switchReplies} from './src/preferences.js'
test('narrow displays: avoid text charts, honor table toggle and explicit rating style',()=>{
  for(const tables of [true,false]){
    const c=Config({tables,ratingStyle:'bar'})
    const raw=Object.fromEntries(Object.entries(c).map(([k,v])=>[k,v.get()]))
    for(const text of [buildRules(c),portable(raw),portable(raw,true)]){
      assert.match(text,/不用字符拼柱状图/)
      assert.match(text,tables?/优先短表/:/用短列表比较数据/)
      assert.match(text,/十格 █/)
    }
  }
})
test('strict import of 1.0 and 1.1 JSON; reject invalid or partial drafts',()=>{
  const old=Object.fromEntries(legacy.map(k=>[k,defaults[k]]))
  const accepted=config({...old,style:'pro',criteria:'a',emoji:false},true)
  assert.deepEqual(accepted,{...defaults,style:'pro',criteria:'a',emoji:false})
  assert.deepEqual(config({...accepted,sources:'off'},true),{...accepted,sources:'off'})
  for(const bad of [null,[],{}, {...old,unexpected:true},{...defaults,style:null},{...defaults,extra:'x'.repeat(1001)}]) assert.throws(()=>config(bad,true))
  assert.deepEqual({...defaults,replyEnabled:true},Object.fromEntries(Object.entries(Config({})).map(([k,v])=>[k,v.get()])))
})
test('pausing and resuming leaves reply drafts and portable preferences intact',()=>{
  let active=true
  const settings=Config({length:'short',extra:'my preference'})
  settings.replyEnabled={get:()=>active}
  const initial=buildRules(settings)
  assert.match(initial,/my preference/)
  active=false
  assert.equal(buildRules(settings),'')
  assert.deepEqual(config({...defaults,replyEnabled:false}),defaults)
  active=true
  assert.equal(buildRules(settings),initial)
})
test('quick switch writes only its field at the observed revision and respects access',async()=>{
  const writes=[]
  const form={mutate:(...args)=>{writes.push(args);return true}}
  const snap={status:'ready',writable:true,revision:3,value:{replyEnabled:true,extra:'keep'}}
  for (const partial of [{status:'loading'},{value:{}},{revision:undefined},{writable:false}]) {
    assert.equal(await switchReplies(form,{...snap,...partial}),false)
  }
  assert.equal(replyState({...snap,status:'unavailable'}),undefined)
  assert.equal(await switchReplies(form,snap),true)
  assert.equal(await switchReplies(form,{...snap,revision:4,value:{replyEnabled:false}}),true)
  assert.deepEqual(writes,[[[{op:'set',path:['replyEnabled'],value:false}],3],[[{op:'set',path:['replyEnabled'],value:true}],4]])
  assert.equal(await switchReplies({mutate:()=>false},snap),false)
})

test('old settings keep values and receive new defaults',()=>{
  const c=Config({style:'simple',criteria:'rubric',autoScene:false,emoji:false})
  assert.deepEqual([c.length.get(),c.sources.get(),c.citation.get(),c.style.get(),c.emoji.get()],['normal','auto','adaptive','simple',false])
  assert.match(buildRules(c),/rubric/)
})
test('source preferences respect host settings and protect citations',()=>{
  const rules=buildRules(Config({sources:'strict',citation:'numbered'}))
  for(const part of ['逐项核对','官方','第三方','不编造链接','[1]','已有等效引用不重复','实际完成']) assert.ok(rules.includes(part))
  assert.doesNotMatch(buildRules(Config({sources:'off'})),/引用|第三方|查原文/)
  assert.match(buildRules(Config({citation:'compact'})),/简短的来源/)
  for(const k of ['sources','citation','length']) assert.throws(()=>Config({[k]:'invalid'}))
})
test('display defaults to native-first and preserves saved display choices',()=>{
  assert.match(buildRules(Config({})),/优先宿主原生引用/)
  for(const [citation,pattern] of Object.entries({adaptive:/就近附短链接/,compact:/文末合并/,numbered:/已知日期/})){
    const saved=config({...defaults,citation},true)
    assert.equal(saved.citation,citation)
    const text=buildRules(Config(saved))
    assert.match(text,pattern);assert.match(text,/不为展示来源追加检索/)
    assert.doesNotMatch(buildRules(Config({...saved,sources:'off'})),/追加检索|原生引用|文档定位/)
  }
})
test('multiple references use flat, left-aligned Markdown lists in all display modes',()=>{
  for(const citation of ['adaptive','compact','numbered']){
    for(const sources of ['auto','strict','off']){
      const c=Config({sources,citation})
      const raw=Object.fromEntries(Object.entries(c).map(([k,v])=>[k,v.get()]))
      for(const text of [buildRules(c),portable(raw),portable(raw,true)]){
        assert.equal(text.includes('同级 Markdown 列表左对齐，每条来源独立一项，不用分号串联'),sources!=='off')
      }
    }
  }
})
test('follow-up examples and derived results retain provenance unless delegated to host',()=>{
  for(const sources of ['auto','strict']) for(const citation of ['adaptive','numbered','compact']){
    const c=Config({sources,citation})
    const raw=Object.fromEntries(Object.entries(c).map(([k,v])=>[k,v.get()]))
    for(const text of [buildRules(c),portable(raw),portable(raw,true)]){
      for(const term of ['按回答内容自检','复用真实数据也保留出处','不冒称本轮查阅','原始数据来源和计算性质','虚构示例','验证依据','未核实','严格格式优先']) assert.ok(text.includes(term),term)
    }
  }
  assert.doesNotMatch(buildRules(Config({sources:'off'})),/按回答内容自检|保留出处/)
})
test('retrieval provenance and knowledge-only scope survive export',()=>{
  for(const sources of ['auto','strict','off']) for(const citation of ['adaptive','compact','numbered']){
    const c=Config({sources,citation})
    const raw=Object.fromEntries(Object.entries(c).map(([k,v])=>[k,v.get()]))
    for(const text of [buildRules(c),portable(raw),portable(raw,true)]){
      for(const term of ['本轮搜索','知识库','不猜训练出处','用户指定检索','模型主动检索','宿主提供','仅有片段','无结果或无权限','不用其他来源补答','文档定位']) assert.equal(text.includes(term),sources!=='off',term)
    }
  }
})
test('portable outputs match the host and omit disabled rubric',()=>{
  for(const length of ['short','normal','long']){
    const c=Config({length,criteria:'secret-rubric',ratings:false,extra:'any language'})
    const raw=Object.fromEntries(Object.entries(c).map(([k,v])=>[k,v.get()]))
    assert.match(portable(raw,true),/^---\nname: tidy-reply\n/)
    for(const skill of [true,false]){
      const output=portable(raw,skill)
      assert.ok(output.includes(buildRules(c)))
      assert.doesNotMatch(output,/secret-rubric|audio\/wav/)
    }
  }
})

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

test('calculations are checked before a conclusion is stated',()=>{
  const rules=buildRules(Config({}))
  for(const term of [
    '先核验，再下结论',
    '先列关键结果表或核对点，再写结论',
    '不在未算完时下判断',
    '严格格式题只输出要求结果，不展示核对过程'
  ]) assert.ok(rules.includes(term),term)
  assert.match(buildRules(Config({length:'short'})),/严格格式题只输出要求结果/)
})

test('disabled headings and ratings have explicit fallback behavior',()=>{
  const noHeadings=buildRules(Config({headings:false}))
  assert.match(noHeadings,/不使用 Markdown 标题/)
  assert.doesNotMatch(noHeadings,/##/)
  const noRatings=buildRules(Config({ratings:false}))
  assert.match(noRatings,/不主动套用评分模板/)
  assert.match(noRatings,/用户明确要求评分时/)
  assert.doesNotMatch(noRatings,/⭐|☆|进度条|百分制/)
})

test('short mode uses a lighter rule set and keeps the verification safeguards',()=>{
  const normal=buildRules(Config({}))
  const short=buildRules(Config({length:'short'}))
  assert.ok(short.length<normal.length*0.75,`short ${short.length} vs normal ${normal.length}`)
  for(const term of ['先核验，再下结论','先列关键结果表或核对点','不在未算完时下判断','严格格式题只输出要求结果','按内容自检','优先宿主原生引用','简短：只保留结论']) assert.ok(short.includes(term),term)
  assert.doesNotMatch(short,/长标题自然换行|不猜训练出处|知识库仅标可披露的文档定位/)
  const off=buildRules(Config({length:'short',sources:'off'}))
  assert.match(off,/不编造链接/)
  assert.doesNotMatch(off,/引用|第三方|查原文|知识库/)
  const disabled=buildRules(Config({length:'short',headings:false,ratings:false,emoji:false}))
  assert.doesNotMatch(disabled,/##|⭐|☆/)
  assert.match(disabled,/不使用 Markdown 标题/)
  assert.match(disabled,/不主动套用评分模板/)
  const custom=buildRules(Config({length:'short',criteria:'每满两小时一星',extra:'保留原文 $&'}))
  assert.match(custom,/评分标准：每满两小时一星/)
  assert.ok(custom.includes('保留原文 $&'))
})

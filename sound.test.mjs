import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const src=readFileSync(new URL('./sound.inc.js',import.meta.url),'utf8')
const {soundPrefs,soundListen,soundDelta}=Function(src+'\n return {soundPrefs,soundListen,soundDelta}')()
const end=(kind,turn=1)=>({event:{type:'turn/end',data:{turn,reason:{kind}}}})
function stream(value){
 const listeners=new Set()
 return {getSnapshot:()=>value,subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn)},set(v){value=v;for(const fn of listeners) fn()},size:()=>listeners.size}
}
test('sound settings opt-in; unsafe URLs and malformed settings ignored',()=>{
 assert.equal(soundPrefs('bad').on,false)
 const p=soundPrefs(JSON.stringify({volume:130,on:1,clip:'https://example.org/test.mp3',done:{tone:'custom'}}))
 assert.equal(p.volume,100);assert.equal(p.on,false);assert.equal(p.clip,'');assert.equal(p.done.tone,'done')
})
test('only completed/error from appended events',()=>{
 const entries=['completed','aborted','interrupted','blocked','max-tokens','forked','error'].map(end)
 for(const kind of ['replace','prepend'])assert.deepEqual(soundDelta('s',{kind,entries}),[])
 assert.deepEqual(soundDelta('s',{kind:'append',entries}).map(x=>x[0]),['done','failed'])
})
test('skip initial pending and history, observe live events, dedup, replace binding and clean up',()=>{
 const list=stream({byId:{s:{retainedBy:{panel:1}}}}), input=k=>new Map([['s',{kind:'approval',key:k}]]),inputs=stream(input('existing'))
 const live={change:{kind:'append',entries:[end('completed')]}}
 const source=stream(live);let b={eventSource:source};const heard=[]
 const stop=soundListen({list,binding:()=>b},inputs,k=>heard.push(k),assert.fail)
 inputs.set(input('existing'));assert.deepEqual(heard,[])
 source.set(live);source.set(live);inputs.set(input('new'));inputs.set(input('new'))
 b={eventSource:stream(live)};list.set(list.getSnapshot());assert.equal(source.size(),0)
 b.eventSource.set({change:{kind:'append',entries:[end('error',2)]}})
 assert.deepEqual(heard,['done','pending','failed']);stop()
 assert.equal(list.size()+inputs.size()+b.eventSource.size(),0)
})
test('missing services degrade without throwing',()=>{
 const faults=[];soundListen(null,null,assert.fail,k=>faults.push(k))();assert.deepEqual(faults,['done','pending'])
})

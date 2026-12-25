import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {Config} from './index.js'
import {portable} from './rules.js'
const text=file=>readFileSync(file,'utf8')
const tones={done:'01-水晶清响',pending:'02-柔和轻叩',failed:'03-低声回落'}
for(const [key,file] of Object.entries(tones)){
  const wav=readFileSync(`tones/${file}.wav`)
  if(wav.toString('ascii',0,4)!=='RIFF'||wav.toString('ascii',8,12)!=='WAVE') throw Error(file)
  tones[key]='data:audio/wav;base64,'+wav.toString('base64')
}
const rules=text('rules.js').replace(/^export \{[^\n]+\}$/m,'')
const client=text('src/settings.js').replace('// @shared',()=>rules)
  .replace('// @version',()=>`const pluginVersion=${JSON.stringify(JSON.parse(text('package.json')).version)}`)
  .replace('// @preferences',()=>text('src/preferences.js').replace(/^export \{[^\n]+\}$/m,''))
  .replace('// @sound',()=>`const TONES=${JSON.stringify(tones)}\n${text('sound.inc.js')}`)
if(!client.includes('function createSounds(')||client.includes('// @shared')) throw Error('Check client assembly')
writeFileSync('client.js',client)
const config=Object.fromEntries(Object.entries(Config({})).map(([key,val])=>[key,val.get()]))
mkdirSync('portable/tidy-reply',{recursive:true})
writeFileSync('portable/tidy-reply/SKILL.md',portable(config,true))
writeFileSync('portable/tidy-reply.md',portable(config))

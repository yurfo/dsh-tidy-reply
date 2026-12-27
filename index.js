import {ratings,densities,renderRules} from './rules.js'
import z from '@deepseek-ai/schemastery'

export const inject = ['systemPrompt']
const flag = (zh, en) => z.boolean().default(true).description({ zh, en }).volatile()
const choice = (values, zh, en) => z.union(values.map(v=>z.const(v))).default(values[0]).description({zh,en}).volatile()
export const Config = z.object({
  replyEnabled: flag('应用回答排版与溯源偏好，不影响本机提示音。','Apply reply formatting and source guidance without changing local sounds.'),
  length: choice(['normal','short','long'],'回答详略','Detail'),
  sources: choice(['auto','off','strict'],'信息溯源','Sources'),
  citation: choice(['adaptive','compact','numbered'],'来源展示','Source display'),
  style: choice(['pretty','simple','business','pro','custom'],'排版风格','Reply style'),
  autoScene: flag('按闲聊、代码与分析场景调节结构。','Adapt to chat, coding and analysis.'),
  ratingStyle: choice(Object.keys(ratings),'评分样式','Rating style'),
  density: choice(['medium','low','high'],'装饰性表情密度','Emoji density'),
  headings: flag('分层标题：多段回答使用加粗的大标题。', 'Use bold headings in multi-section answers.'),
  tables: flag('紧凑表格：合并同类数据，单项回答不制表。', 'Group related data in tables except for single items.'),
  ratings: flag('仅在有评分标准和依据时评级。', 'Rate comparisons only when criteria and evidence are available.'),
  criteria: z.string().max(500).default('').description({zh:'评分标准：仅启用评级时发送给模型，请勿填写敏感信息。',en:'Rubric sent to the model with ratings on. No secrets.'}).volatile(),
  emoji: flag('装饰性 Emoji，独立于评分样式。', 'Decorative emoji, independent of ratings.'),
  extra: z.string().max(1000).default('').description({zh:'补充排版偏好会发送给模型，请勿填写敏感信息。',en:'Extra formatting preferences sent to the model. Do not enter secrets.'}).volatile()
})

export function buildRules(config) {
  if (!config.replyEnabled.get()) return ''
  const c = Object.fromEntries(Object.entries(config).map(([k,v])=>[k,v.get()]))
  return renderRules(c)
}

export function apply(ctx, config) {
  const text = () => buildRules(config)
  ctx.effect(() => ctx.systemPrompt.section({
    name: 'dsh-tidy-reply:format', order: 750, interpolate: false, text,
    retirement: 'The Tidy reply formatting preferences no longer apply.'
  }))
}

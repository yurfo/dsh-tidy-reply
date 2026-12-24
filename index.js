import z from '@deepseek-ai/schemastery'

export const inject = ['systemPrompt']
const flag = (zh, en) => z.boolean().default(true).description({ zh, en }).volatile()
const choice = (values, zh, en) => z.union(values.map(v=>z.const(v))).default(values[0]).description({zh,en}).volatile()
const styles = {
  simple: '简约：直接给出答案和必要依据，省略开场白。',
  business: '商务：从决策要点写起，区分成本、风险和下一步，不虚构责任人与期限。',
  pro: '专业：说明假设、证据和适用边界，区分事实与推断。',
  pretty: '精美：突出一眼可读的要点，保持各段简短、布局均衡。',
  custom: '自定义：按用户的补充偏好决定语气与详略。'
}
const ratings = {stars:'用 ⭐ 和 ☆ 表示得分和剩余星数',bar:'用十格 █ 和 ░ 进度条并附准确分数',percent:'用百分制标出分数'}
const densities = {low:'全文至多一个',medium:'适度使用，避免连续出现',high:'可在每节标题使用一个'}
export const Config = z.object({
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
  const c = Object.fromEntries(Object.entries(config).map(([k,v])=>[k,v.get()]))
  const rubric = c.criteria.trim()
  return [
    '以下仅为面向用户的默认排版偏好。沿用用户语言，优先满足本次明确格式要求。代码、原文、纯文本和机器可读输出保持所要求格式，不添加装饰。',
    '结论前置，合并重复信息，突出关键数据。缺失信息标注“（待补充：具体缺项）”或对应语言，不编造。简单问题直接回答，不强行分节。',
    styles[c.style],
    c.autoScene && '根据问题调整：闲聊自然简短；编程先给可执行方案和必要验证；分析先说结论，再说明数据、单位与限制。',
    c.headings && '按主题分节，每节只讲一件事；标题用 ## **标题** 或 ### **小标题**。',
    c.tables && '适合比较或枚举的多项数据统一用紧凑 Markdown 表格；单项或不适合制表的内容不使用表格。',
    c.ratings && `只对适合评价的多项比较逐项评分。简述共同评分标准，量表适用时${ratings[c.ratingStyle]}。单项、纯枚举不评级；缺少标准时标注“（待补充：评分刻度与标准）”，证据不足的项标注“暂不评级”及缺项。`,
    c.ratings && rubric && `未另行指定时，评分标准为：${rubric}`,
    c.emoji ? `装饰性 Emoji：${densities[c.density]}。` : '不添加装饰性 Emoji。',
    c.extra.trim() && `补充排版偏好：${c.extra.trim()}`
  ].filter(Boolean).join('\n')
}

export function apply(ctx, config) {
  const text = () => buildRules(config)
  ctx.effect(() => ctx.systemPrompt.section({
    name: 'dsh-tidy-reply:format', order: 750, interpolate: false, text,
    retirement: 'The Tidy reply formatting preferences no longer apply.'
  }))
}

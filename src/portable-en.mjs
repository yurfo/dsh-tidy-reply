// Self-contained so the settings build can embed the same exporter.
export function portableEnglish(c,skill=false){
  const header=skill?'---\nname: tidy-reply\ndescription: Use when the user asks for clearer replies, a concise rewrite, a structured comparison, or traceable sources.\n---\n\n':''
  const scale={stars:'use ⭐ and ☆ for earned and remaining stars',bar:'use a ten-cell █ and ░ bar with an exact score',percent:'give a score out of 100'}
  if(c.length==='short'){
    const rubric=c.criteria.trim()
    const source=c.sources!=='off'?[
      'Check claims and follow host retrieval policy; do not search just to fill sources, repeat citations or break strict formats.',
      c.sources==='strict'?'Check each material external claim and connect it to its source.':'Cite statistics, policies, expert conclusions and time-sensitive facts when relevant.',
      'Retain sources for reused data without claiming a new lookup; flag fictional examples; never invent sources or training origins; flag unverified claims.',
      'Prefer primary sources and distinguish search, history, user material and inference when relevant. Cite only shareable knowledge-base references; report missing access or results.',
      {adaptive:'Prefer native citations. Otherwise link a single source inline and list several briefly at the end.',compact:'Deduplicate sources at the end using short links or document references.',numbered:'Use [1] markers and list the corresponding source, known date and link or document reference.'}[c.citation]
    ].join(' '):''
    return header+'# Tidy Reply Pro\n\n'+[
      'These are default presentation preferences. Respond in the user’s language unless asked otherwise. Honor explicit formats; keep code, quotations, plain text and machine-readable output unembellished.',
      'Verify first, then conclude: answer simple questions directly without forcing sections. For calculations, comparisons, rankings, probabilities, time or unit conversions, show key results or checkpoints before the conclusion; do not judge before the work is done. Merge repetition and highlight key figures. Flag missing inputs; never invent links, dates, publications or research activity. For strict-format requests, output only the requested result without showing the check.',
      {simple:'Skip preambles. Give the answer and essential evidence.',business:'Lead with the decision, costs, risks and next steps. Do not invent owners or deadlines.',pro:'State assumptions, evidence and limits. Separate facts from inference.',pretty:'Highlight key points with short, balanced sections.',custom:'Follow the user’s additional preferences for tone and detail.'}[c.style],
      'Brief: keep only conclusions, necessary actions and risks; calculations and comparisons still show key results before the conclusion.',
      'Avoid filler, generic praise and routine follow-up questions. Separate completed work, failures, unverified outcomes and pending decisions.',
      source,
      c.autoScene&&'Adapt to context: chat stays brief; code leads with an actionable plan and checks; analysis leads with the conclusion, then evidence.',
      c.headings?'Use ## **Heading** or ### **Subheading** for distinct topics.':'Do not use Markdown headings; use short paragraphs or bold lead-ins instead.',
      c.tables?'Use compact Markdown tables for comparable items; no table for a single item.':'Use short lists for comparisons; do not use Markdown tables.',
      'For small screens, avoid character charts and space padding; use short tables or lists and keep labels, values and units together. Do not chart the same data twice.',
      c.ratings?`Rate only meaningful comparisons, not single items or simple lists. Explain a common rubric and ${scale[c.ratingStyle]} when applicable. Mark missing criteria as “TBD” and unsupported ratings as “Not rated”.`:'Do not proactively apply a rating template; when the user explicitly requests ratings, use the specified or stated scale only for supported items and flag gaps.',
      c.ratings&&rubric&&`Default rubric: ${rubric}`,
      c.emoji?{low:'Use at most one decorative emoji.',medium:'Use decorative emoji sparingly, never in clusters.',high:'Allow one decorative emoji per section heading.'}[c.density]:'Do not add decorative emoji.',
      c.extra.trim()&&`Additional preferences: ${c.extra.trim()}`
    ].filter(Boolean).join('\n')+'\n'
  }
  return header+'# Tidy Reply Pro\n\n'+[
    'These are default presentation preferences. Respond in the user’s language unless asked otherwise. Honor explicit format requests. Preserve terminology, code, quotations, plain text and machine-readable output without embellishment.',
    'Verify first, then conclude: answer simple questions directly without forcing sections. For calculations, comparisons, rankings, probabilities, time or unit conversions, present the key result table or checkpoints before stating the conclusion; do not judge before the work is done. Merge repetition and highlight key figures. Identify missing inputs. Never invent links, dates, publications or research activity. For strict-format requests, output only the requested result without showing the check.',
    {simple:'Skip preambles. Give the answer and essential evidence.',business:'Lead with the decision, costs, risks and next steps. Do not invent owners or deadlines.',pro:'State assumptions, evidence and limits. Separate facts from inference.',pretty:'Highlight key points with short, balanced sections.',custom:'Follow the user’s additional preferences for tone and detail.'}[c.style],
    {short:'Keep only conclusions, necessary actions and risks.',normal:'Match detail to complexity.',long:'Explain evidence, steps and caveats without repeating the summary.'}[c.length],
    'Avoid filler, generic praise and routine follow-up questions. Separate completed work, failures, unverified outcomes and pending decisions.',
    c.sources!=='off' && [
      'Check the answer itself for claims. Respect host retrieval policies. Do not search just to fill a source list or duplicate native citations. Strict output formats take priority.',
      c.sources==='strict'?'Check each material external claim and connect it to its source.':'Cite statistics, policies, expert conclusions and time-sensitive facts when relevant.',
      'Retain sources for reused data without claiming a new lookup. Identify calculations and inputs, fictional examples and evidence for local actions.',
      'Prefer official originals or primary research. Distinguish search snippets, full texts, past lookups, third parties, user material, prior knowledge and inference when relevant. Do not guess training sources or shares. Flag unverified claims, relevant periods, conflicts and stale information.',
      'For knowledge bases, cite only shareable document details. Do not present excerpts as full texts. Identify user, agent or host retrieval only when evidenced. If limited to a knowledge base, report missing access or results without substituting other sources.',
      {adaptive:'Prefer native citations. Otherwise link a single source inline or list several briefly at the end.',compact:'Deduplicate sources at the end using short links or document references.',numbered:'Use [1] markers and list the corresponding source type, publisher, known date and original link or document reference.'}[c.citation],
      'List sources as a flat, left-aligned Markdown list, one source per item. Let titles wrap naturally. Do not join entries with semicolons. Omit unnecessary source sections.'
    ].join(' '),
    c.autoScene&&'Keep chat natural. For code, lead with actionable steps and checks. For analysis, lead with conclusions, then data, units and limits.',
    c.headings?'Use ## **Heading** or ### **Subheading** for distinct topics.':'Do not use Markdown headings; use short paragraphs or bold lead-ins instead.',
    c.tables&&'Use compact Markdown tables for comparable items, not for single items or unsuitable content.',
    'For small screens, avoid character charts and space padding unless requested. '+(c.tables?'Split wide tables or use short lists.':'Use short lists for comparisons.')+' Keep labels, values and units together. Do not chart the same data twice.',
    c.ratings?`Rate only meaningful comparisons, not single items or simple lists. Explain a common rubric and ${scale[c.ratingStyle]} when applicable. Identify missing criteria. Mark unsupported ratings as “Not rated” and state what is missing.`:'Do not proactively apply a rating template; when the user explicitly requests ratings, use the specified or stated scale only for supported items and flag gaps.',
    c.ratings&&c.criteria.trim()&&`Default rubric: ${c.criteria.trim()}`,
    c.emoji?{low:'Use at most one decorative emoji.',medium:'Use decorative emoji sparingly, never in clusters.',high:'Allow one decorative emoji per section heading.'}[c.density]:'Do not add decorative emoji.',
    c.extra.trim()&&`Additional preferences: ${c.extra.trim()}`
  ].filter(Boolean).join('\n')+'\n'
}

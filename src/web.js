// General questions are answered from Wikipedia. It is free, needs no API key,
// and allows browser requests with origin=*.
export const google = (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`

export function searchTerm(question) {
  const term = question
    .trim()
    .replace(/[?!.]+$/, '')
    .replace(/^(please\s+)?((can|could) you\s+(please\s+)?)?(tell me|explain|search( for)?|define)(\s+about)?\s+/i, '')
    .replace(/^(what|who|where)(\s+(is|are|was|were)|'s|’s)\s+((a|an|the)\s+)?/i, '')
    .replace(/^(ano|sino|nasaan|saan)(\s+ang ibig sabihin ng|\s+(ang|si|ba ang|yung|yong))\s+/i, '')
    .trim()
  return term || question.trim()
}

async function lookUp(wiki, term) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', origin: '*',
    generator: 'search', gsrsearch: term, gsrlimit: '1',
    prop: 'extracts|info', exintro: '1', explaintext: '1', exsentences: '3', inprop: 'url',
  })
  const signal = AbortSignal.timeout?.(8000)
  const response = await fetch(`https://${wiki}.wikipedia.org/w/api.php?${params}`, { signal })
  if (!response.ok) throw new Error(`Wikipedia returned ${response.status}`)
  const page = (await response.json()).query?.pages?.[0]
  return page?.extract ? page : null
}

export async function searchWeb(question, lang) {
  const say = (en, tl) => (lang === 'tl' ? tl : en)
  const term = searchTerm(question)
  const fallback = { label: say('Search on Google', 'I-search sa Google'), url: google(question) }
  try {
    const page = (lang === 'tl' && (await lookUp('tl', term))) || (await lookUp('en', term))
    if (!page) return { text: say('I couldn’t find an answer to that.', 'Wala akong nahanap na sagot diyan.'), link: fallback }
    return {
      text: `${page.title}\n\n${page.extract.trim()}`,
      link: { label: say('Source: Wikipedia', 'Pinagmulan: Wikipedia'), url: page.fullurl },
    }
  } catch {
    return { text: say('I couldn’t reach Wikipedia right now.', 'Hindi ko ma-access ang Wikipedia ngayon.'), link: fallback }
  }
}

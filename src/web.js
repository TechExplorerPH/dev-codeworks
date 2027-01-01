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

// Words that say nothing about the subject of a question.
const filler = new Set(
  ('a an the of in on at to for is are was were be do does did what whats who whos where when why how which can could would you me my please tell explain search define about meaning mean ' +
    'ano anong sino sinong saan nasaan kailan bakit paano ang ng sa si ni mga ba po opo yung yong ito iyan iyon na at ay ko mo ka nga naman lang ibig sabihin kahulugan').split(' '),
)
const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
export const keywords = (question) => plain(question).split(/[^a-z0-9#+]+/).filter((w) => w && !filler.has(w))

// Accept a page only if its title is about the subject and it covers every keyword.
// Showing nothing is better than showing an unrelated article.
export function isRelevant(page, words) {
  if (!page.extract || !words.length) return false
  const split = (text) => plain(text).split(/[^a-z0-9#+]+/)
  const title = split(page.title)
  const all = new Set([...title, ...split(page.extract)])
  return words.some((w) => title.includes(w)) && words.every((w) => all.has(w))
}

async function lookUp(wiki, words) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', origin: '*',
    generator: 'search', gsrsearch: words.join(' '), gsrlimit: '5',
    prop: 'extracts|info', exintro: '1', explaintext: '1', exlimit: '5', inprop: 'url',
  })
  const signal = AbortSignal.timeout?.(8000)
  const response = await fetch(`https://${wiki}.wikipedia.org/w/api.php?${params}`, { signal })
  if (!response.ok) throw new Error(`Wikipedia returned ${response.status}`)
  const pages = (await response.json()).query?.pages ?? []
  return pages.sort((a, b) => a.index - b.index).find((page) => isRelevant(page, words))
}

const shorten = (text) => text.trim().split(/(?<=[.!?])\s+(?=[A-Z])/).slice(0, 3).join(' ')

export async function searchWeb(question, lang) {
  const say = (en, tl) => (lang === 'tl' ? tl : en)
  const words = keywords(searchTerm(question))
  const fallback = { label: say('Search on Google', 'I-search sa Google'), url: google(question) }
  const unsure = { text: say('I’m not sure about that, so I won’t guess.', 'Hindi ako sigurado diyan, kaya hindi ako manghuhula.'), link: fallback }
  if (!words.length) return unsure
  try {
    const page = (lang === 'tl' && (await lookUp('tl', words))) || (await lookUp('en', words))
    if (!page) return unsure
    return {
      text: `${page.title}\n\n${shorten(page.extract)}`,
      link: { label: say('Source: Wikipedia', 'Pinagmulan: Wikipedia'), url: page.fullurl },
    }
  } catch {
    return { text: say('I couldn’t reach Wikipedia right now.', 'Hindi ko ma-access ang Wikipedia ngayon.'), link: fallback }
  }
}

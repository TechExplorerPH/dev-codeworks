import { google } from './web.js'
import { linkReply } from './links.js'
import { profile, skills, experience, certifications, education, strengths, beyondCode } from './data.js'

// Questions about John are answered from data.js. Other questions are marked
// with `search` so the chat can look them up (see web.js).
const allSkills = Object.values(skills).flat()
const linkedin = 'linkedin.com/in/jegjimenez'
const now = experience[0]
const list = (items) => items.map((i) => `• ${i}`).join('\n')

const tagalog = /\b(ano|anong|sino|sinong|saan|nasaan|paano|kailan|ilan|ba|mo|niya|siya|sya|ang|ng|mga|kumusta|kamusta|salamat|trabaho|karanasan|alam|kaya|marunong|pwede|puwede|po|opo|meron|mayroon|natapos|nakatira)\b/

const topics = [
  {
    id: 'contact',
    match: /\b(salary|rate|sahod|magkano|hire|hiring|available|availability|contact|email|reach|message|linkedin|phone|number|interview|kontak)\b/,
    en: () => `The best way to reach John is through LinkedIn:\n${linkedin}`,
    tl: () => `Pinakamadaling makausap si John sa LinkedIn:\n${linkedin}`,
    next: ['What are his skills?', 'Certifications?'],
  },
  {
    id: 'certs',
    match: /\b(certif\w*|award\w*|achievement\w*|parangal)\b/,
    en: () => `Here are John's certifications and awards:\n${list(certifications.map(([n, y]) => `${n} (${y})`))}`,
    tl: () => `Ito ang mga certification at award ni John:\n${list(certifications.map(([n, y]) => `${n} (${y})`))}`,
    next: ['Where did he study?', 'How can I contact him?'],
  },
  {
    id: 'education',
    match: /\b(school|study|studied|education|degree|course|college|university|aral|nag-aral|natapos|kurso)\b/,
    en: () => `John's education:\n${list(education.map(([c, s, y]) => `${c}, ${s} (${y})`))}`,
    tl: () => `Ito ang pinag-aralan ni John:\n${list(education.map(([c, s, y]) => `${c}, ${s} (${y})`))}`,
    next: ['Certifications?', 'Work experience?'],
  },
  {
    id: 'location',
    match: /\b(where (is|does) (he|john) (live|based)|where are you|location|located|based|address|taga ?saan|nakatira|saan (siya|sya) (galing|nakatira))\b/,
    en: () => `John is based in ${profile.location}.`,
    tl: () => `Nasa ${profile.location} si John.`,
    next: ['Where does he work now?', 'How can I contact him?'],
  },
  {
    id: 'current',
    match: /\b(current\w*|now|today|ngayon|present|nagtatrabaho)\b/,
    en: () => `John is a ${now.role} at ${now.company}, since February 2023. He builds enterprise applications on OutSystems and guides junior and mid-level developers.`,
    tl: () => `${now.role} si John sa ${now.company} mula February 2023. Gumagawa siya ng enterprise applications sa OutSystems at gumagabay sa junior at mid-level developers.`,
    next: ['Work experience?', 'Can he lead a team?'],
  },
  {
    id: 'leadership',
    match: /\b(lead\w*|mentor\w*|manage\w*|team|pamunuan)\b/,
    en: () => 'Yes. John guides and leads junior and mid-level developers, enforces development best practices, and has experience coordinating cross-functional teams.',
    tl: () => 'Oo. Ginagabayan at pinamumunuan ni John ang junior at mid-level developers, at may karanasan siya sa pag-coordinate ng cross-functional teams.',
    next: ['What are his strengths?', 'How can I contact him?'],
  },
  {
    id: 'strengths',
    match: /\b(strengths?|strong|why|bakit|galing|best at)\b/,
    en: () => `John's strengths:\n${list(strengths.map(([t, d]) => `${t}: ${d}`))}`,
    tl: () => `Ito ang mga strength ni John:\n${list(strengths.map(([t]) => t))}`,
    next: ['What does he do beyond coding?', 'How can I contact him?'],
  },
  {
    id: 'beyond',
    match: /\b(beyond|document\w*|testing|test|qa|training|train)\b/,
    en: () => `Besides coding, John handles:\n${list(beyondCode.map(([t, d]) => `${t}: ${d}`))}`,
    tl: () => `Bukod sa coding, ginagawa rin ni John ang:\n${list(beyondCode.map(([t]) => t))}`,
    next: ['What are his skills?', 'Work experience?'],
  },
  {
    id: 'domains',
    match: /\b(build\w*|built|projects?|industr\w*|business|domain|gawa|ginagawa)\b/,
    en: () => 'John builds enterprise apps on OutSystems, migrates legacy systems, and has built business systems, reports, and dashboards for finance, human resources, manufacturing, and marketing.',
    tl: () => 'Gumagawa si John ng enterprise apps sa OutSystems, nagmi-migrate ng legacy systems, at nakagawa na ng business systems at reports para sa finance, HR, manufacturing, at marketing.',
    next: ['What are his skills?', 'Where does he work now?'],
  },
  {
    id: 'experience',
    match: /\b(experience|work\w*|job\w*|company|companies|career|trabaho|karanasan|history)\b/,
    en: () => `John has 8+ years in software development:\n${list(experience.map((j) => `${j.role}, ${j.company} (${j.dates})`))}`,
    tl: () => `Mahigit 8 taon na si John sa software development:\n${list(experience.map((j) => `${j.role}, ${j.company} (${j.dates})`))}`,
    next: ['Where does he work now?', 'What does he build?'],
  },
  {
    id: 'skills',
    match: /\b(skills?|tech\w*|stack|languages?|alam|kaya|marunong|database\w*|tools?)\b/,
    en: () => `John works with:\n${list(Object.entries(skills).map(([g, i]) => `${g}: ${i.join(', ')}`))}`,
    tl: () => `Ito ang mga gamit ni John:\n${list(Object.entries(skills).map(([g, i]) => `${g}: ${i.join(', ')}`))}`,
    next: ['Does he know React?', 'Certifications?'],
  },
  {
    id: 'about',
    match: /\b(who|sino|about|yourself|introduce|john|name|pangalan|what does he do)\b/,
    en: () => `${profile.name} is a ${now.role} at ${now.company}. He is a full stack developer experienced in the whole software development lifecycle, from concept to delivery.`,
    tl: () => `Si ${profile.name} ay ${now.role} sa ${now.company}. Full stack developer siya na may karanasan sa buong software development lifecycle.`,
    next: ['What are his skills?', 'Work experience?'],
  },
]

// "John Lennon" is not a question about John Jimenez.
const aboutJohn = /\b(he|him|his|siya|sya|niya|jej|jimenez)\b|\bjohn\b(?!\s+(?!(edward|g|jimenez|a|an|the|do|does|work\w*|know|good|from|now|currently|based|certified|available|ba|sa|ng|ngayon)\b)[a-z])/
const toBot = /\b(you|your|ikaw|mo|ka)\b/
const general = /^((please )?(can|could) you (please )?(tell me|explain|search)|what('s|’s)? |who('s|’s)? |where |when |why |how |define |search |tell me about |ano(ng)? |sino(ng)? |saan |nasaan |kailan |bakit |paano )/
const live = /\b(weather|forecast|panahon|news|balita|price|presyo|exchange rate|score|what time|anong oras)\b/

const start = ['Who is John?', 'What are his skills?', 'Where does he work now?', 'How can I contact him?']

// `last` is the id of the previous topic, used for follow-ups such as "tell me more".
export function reply(question, last) {
  const q = question.toLowerCase().trim()
  const lang = tagalog.test(q) ? 'tl' : 'en'
  const say = (en, tl) => (lang === 'tl' ? tl : en)
  const words = q.split(/[^a-z0-9#.+]+/).map((w) => w.replace(/\.+$/, ''))
  const found = allSkills.filter((s) => {
    const skill = s.toLowerCase()
    return skill.includes(' ') ? q.includes(skill) : words.includes(skill)
  })

  const personal = aboutJohn.test(q)
  const link = linkReply(q, say, personal)
  if (link) return { ...link, next: start }
  const chat = /\b(thanks?|thank you|salamat|bye|paalam|hi|hello|kumusta|kamusta)\b/.test(q)
  // "Can you tell me what is..." is a request for information, not a question about the bot.
  const asksInfo = general.test(q) && !(/^(what|who|how|where)\b.*\b(you|your)\b/.test(q))

  if (!personal && asksInfo && !chat) {
    if (live.test(q))
      return {
        text: say('I can’t check live information like that.', 'Hindi ko ma-check ang live na impormasyon na ganyan.'),
        link: { label: say('Search on Google', 'I-search sa Google'), url: google(question) },
        next: start,
      }
    return { search: true, lang, topic: 'web', next: start }
  }

  if (found.length) {
    const names = found.join(', ')
    return {
      text: say(`Yes, ${names} ${found.length > 1 ? 'are' : 'is'} among John's skills.`, `Oo, kasama sa skills ni John ang ${names}.`),
      topic: 'skills',
      next: ['What are all his skills?', 'Work experience?'],
    }
  }

  const topic = topics.find((t) => t.match.test(q))
  if (topic) return { text: topic[lang](), topic: topic.id, next: topic.next }

  if (/\b(thanks?|thank you|salamat|ty)\b/.test(q))
    return { text: say('You’re welcome! Anything else you’d like to know?', 'Walang anuman! May gusto ka pa bang malaman?'), next: start }
  if (/\b(bye|goodbye|paalam)\b/.test(q))
    return { text: say('Thanks for stopping by!', 'Salamat sa pagbisita!'), next: start }
  if (/\b(hi|hello|hey|good (morning|afternoon|evening)|kumusta|kamusta|magandang)\b/.test(q))
    return { text: say('Hello! What would you like to know about John?', 'Kumusta! Ano ang gusto mong malaman tungkol kay John?'), next: start }

  if (last === 'experience' || last === 'current') {
    if (/\b(more|detail\w*|tell me|pa|iba)\b/.test(q))
      return { text: list(now.points.slice(0, 6)), topic: last, next: ['Can he lead a team?', 'What are his skills?'] }
  }

  // Never search the web for personal details about John or about the bot.
  if (!personal && !toBot.test(q) && words.length > 1) return { search: true, lang, topic: 'web', next: start }

  return {
    text: say(
      `I don’t have that information. You can ask about John’s skills, experience, or certifications, or message him at ${linkedin}.`,
      `Wala akong impormasyon tungkol diyan. Pwede kang magtanong tungkol sa skills, experience, o certifications ni John, o i-message siya sa ${linkedin}.`,
    ),
    next: start,
  }
}

export const opening = {
  me: false,
  text: 'Hi! I’m John’s automated assistant. Ask me in English or Tagalog about his work, or a general question and I’ll look it up on Wikipedia.',
}
export { start }

// Answers "what is the link of ...". Only addresses listed here are given;
// for any other site the chat offers a Google search instead of guessing.
import { google } from './web.js'

const sites = {
  indeed: ['Indeed Philippines', 'https://ph.indeed.com'],
  jobstreet: ['JobStreet Philippines', 'https://ph.jobstreet.com'],
  onlinejobs: ['OnlineJobs.ph', 'https://www.onlinejobs.ph'],
  kalibrr: ['Kalibrr', 'https://www.kalibrr.com'],
  upwork: ['Upwork', 'https://www.upwork.com'],
  linkedin: ['LinkedIn', 'https://www.linkedin.com'],
  github: ['GitHub', 'https://github.com'],
  google: ['Google', 'https://www.google.com'],
  gmail: ['Gmail', 'https://mail.google.com'],
  youtube: ['YouTube', 'https://www.youtube.com'],
  facebook: ['Facebook', 'https://www.facebook.com'],
  wikipedia: ['Wikipedia', 'https://www.wikipedia.org'],
  outsystems: ['OutSystems', 'https://www.outsystems.com'],
}
const john = {
  linkedin: ['John’s LinkedIn', 'https://www.linkedin.com/in/jegjimenez/'],
  outsystems: ['John’s OutSystems profile', 'https://www.outsystems.com/profile/lswfyvgigc/overview'],
}

export function linkReply(q, say, personal) {
  if (!/\b(link|url|website|web ?site)\b/.test(q)) return null
  const words = q.replace(/\b(job street|online jobs)\b/g, (m) => m.replace(' ', '')).split(/[^a-z0-9]+/)
  // "linkedin link" with no other context means John's profile on this site.
  const mine = personal || /\b(mo|your)\b/.test(q)
  const key = Object.keys(sites).find((k) => words.includes(k))
  const site = key ? (mine && john[key]) || sites[key] : mine ? john.linkedin : null

  if (site) {
    const [name, url] = site
    return { text: say(`Here is the link to ${name}:\n${url}`, `Ito ang link ng ${name}:\n${url}`), link: { label: say(`Open ${name}`, `Buksan ang ${name}`), url } }
  }
  // Asking for some other site's link ("link ng ...", "... website").
  if (/\b(link|url|website|web ?site) (ng|of|for|to|sa) \S|\S (link|website)\??$/.test(q) && !/^(what is|what's|ano ang) (a |an )?(link|url|website)\??$/.test(q))
    return {
      text: say('I don’t have a verified link for that.', 'Wala akong siguradong link para diyan.'),
      link: { label: say('Search on Google', 'I-search sa Google'), url: google(q) },
    }
  return null
}

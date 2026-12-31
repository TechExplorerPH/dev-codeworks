import { useEffect, useRef, useState } from 'react'
import { profile, skills, experience, certifications, education } from './data.js'
import './chat.css'

const allSkills = Object.values(skills).flat()
const linkedin = 'linkedin.com/in/jegjimenez'

function reply(question) {
  const q = question.toLowerCase()
  const words = q.split(/[^a-z0-9#.+]+/).map((w) => w.replace(/\.+$/, ''))
  const found = allSkills.filter((s) => {
    const skill = s.toLowerCase()
    return skill.includes(' ') ? q.includes(skill) : words.includes(skill)
  })
  const has = (pattern) => pattern.test(q)
  const now = experience[0]
  const intro = `${profile.name} is a ${now.role} at ${now.company}. He is a full stack developer experienced in the whole software development lifecycle, from concept to delivery.`

  if (found.length) return `Yes, John's skills include ${found.join(', ')}.`
  if (has(/\b(who|sino|about|yourself|introduce|what does (he|john) do|what do you do)\b/)) return intro
  if (has(/\b(salary|rate|sahod|hire|available|availability|contact|email|reach|linkedin|phone|number)\b/))
    return `Please message John on LinkedIn: ${linkedin}`
  if (has(/\b(certif\w*|award\w*|achievement\w*)\b/)) return certifications.map(([n, y]) => `${n} (${y})`).join('; ')
  if (has(/\b(school|study|studied|education|degree|course|college|aral|natapos)\b/))
    return education.map(([c, s, y]) => `${c}, ${s} (${y})`).join('; ')
  if (has(/\b(current\w*|now|today|ngayon|present)\b/)) return `John is a ${now.role} at ${now.company}, since February 2023.`
  if (has(/\b(experience|work\w*|job\w*|company|companies|career|trabaho|karanasan)\b/))
    return experience.map((j) => `${j.role}, ${j.company} (${j.dates})`).join('; ')
  if (has(/\b(skills?|tech\w*|stack|languages?|alam|kaya|database\w*)\b/)) return `John works with ${allSkills.join(', ')}.`
  if (has(/\b(john|name|pangalan)\b/)) return intro
  if (has(/\b(hi|hello|hey|kumusta|kamusta)\b/)) return 'Hello! Ask me about John’s experience, skills, certifications, or education.'
  return `I don’t have an answer for that. Try asking about experience or skills, or message John at ${linkedin}.`
}

const suggestions = ['Who is John?', 'What are his skills?', 'Where does he work now?', 'Certifications?']

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [messages, setMessages] = useState([
    { me: false, text: 'Hi! I’m John’s automated assistant. Ask me about his work and skills.' },
  ])
  const log = useRef(null)

  // Scroll to the latest question so the answer is read from the top.
  // The braces matter: an effect must not return the result of a scroll call.
  useEffect(() => {
    const box = log.current
    const last = box && [...box.querySelectorAll('.me')].pop()
    if (last) box.scrollTop = last.offsetTop - box.firstElementChild.offsetTop
  }, [messages, open])

  const ask = (question) => {
    if (!question.trim()) return
    setMessages((m) => [...m, { me: true, text: question }, { me: false, text: reply(question) }])
    setText('')
  }

  return (
    <div className="chat">
      {open && (
        <div className="chat-box" role="dialog" aria-label="Ask about John">
          <div className="chat-log" ref={log} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={m.me ? 'me' : 'bot'}>{m.text}</p>
            ))}
          </div>
          <div className="chips">
            {suggestions.map((s) => (
              <button key={s} onClick={() => ask(s)}>{s}</button>
            ))}
          </div>
          <div className="chat-input">
            <input value={text} aria-label="Your question" placeholder="Type a question" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && ask(text)} />
            <button onClick={() => ask(text)}>Send</button>
          </div>
        </div>
      )}
      <button className="chat-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close chat' : '💬 Ask about me'}
      </button>
    </div>
  )
}

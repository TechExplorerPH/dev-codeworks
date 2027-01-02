import { useEffect, useRef, useState } from 'react'
import { reply, opening, start } from './reply.js'
import { AI_URL, askAI } from './ai.js'
import './chat.css'
import './grey.css'
import Robot from './Robot.jsx'

// Left empty so no address is public. Fill it in to pre-address drafts to John.
const JOHN_EMAIL = ''

const mailto = (to, subject, body) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 1500))}`
const transcript = (list) => list.map((m) => `${m.me ? 'Me' : 'Assistant'}: ${m.text}`).join('\n\n')

function save(list) {
  const url = URL.createObjectURL(new Blob([transcript(list)], { type: 'text/plain' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'chat-with-john-assistant.txt'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function Draft({ text }) {
  const subject = text.match(/^Subject:\s*(.*)$/m)[1]
  const body = text.slice(text.indexOf('Subject:')).split('\n').slice(1).join('\n').trim()
  return (
    <span className="draft">
      <a href={mailto(JOHN_EMAIL, subject, body)}>Open in email app</a>
      <button type="button" onClick={() => navigator.clipboard?.writeText(`${subject}\n\n${body}`)}>Copy draft</button>
      {!JOHN_EMAIL && <small>No address is filled in. You can paste the draft into a LinkedIn message.</small>}
    </span>
  )
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([
    { ...opening, text: 'Hi! Ask me about John’s work and skills, or I can help you write him an email.' },
  ])
  const [suggestions, setSuggestions] = useState(start)
  const [reaction, setReaction] = useState('')
  const topic = useRef(null)
  const log = useRef(null)
  const input = useRef(null)

  useEffect(() => {
    if (open && window.matchMedia('(pointer: fine)').matches) input.current.focus()
  }, [open])

  useEffect(() => {
    const box = log.current
    const last = box && [...box.querySelectorAll('.me')].pop()
    if (last) box.scrollTop = last.offsetTop - box.offsetTop
  }, [messages, typing, open])

  // The contact section's button opens the chat and starts an email draft.
  useEffect(() => {
    const draft = () => {
      setOpen(true)
      ask('Help me write an email to John')
    }
    window.addEventListener('ask-email', draft)
    return () => window.removeEventListener('ask-email', draft)
  })

  // The robot talks for a while after each reply, or cheers after a thank-you.
  useEffect(() => {
    if (!reaction) return
    const timer = setTimeout(() => setReaction(''), reaction === 'happy' ? 2600 : 3000)
    return () => clearTimeout(timer)
  }, [reaction, messages])

  const mood = typing ? 'think' : reaction || (text ? 'listen' : 'idle')

  const ask = async (question) => {
    if (!question.trim() || typing) return
    const answer = reply(question, topic.current)
    const wantsEmail = /\b(e-?mail|message|mensahe|draft)\b/i.test(question)
    setMessages((m) => [...m, { me: true, text: question }])
    setText('')
    setTyping(true)
    let result
    if (AI_URL && (wantsEmail || !answer.link)) {
      const history = [...messages.slice(1), { me: true, text: question }]
        .map((m) => ({ role: m.me ? 'user' : 'assistant', content: m.text }))
      result = await askAI(history).then((t) => ({ text: t }), () => null)
    }
    result ||= answer.search
      ? { text: 'I can only help with questions about John and with messages to him.' }
      : answer
    topic.current = answer.topic || topic.current
    setMessages((m) => [...m, { me: false, text: result.text, link: result.link }])
    setSuggestions(answer.next)
    setReaction(/\b(thanks?|thank you|salamat|galing|nice|cute|love)\b/i.test(question) ? 'happy' : 'talk')
    setTyping(false)
  }

  return (
    <div className="chat" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <div className="chat-box" role="dialog" aria-label="Ask about John">
          <div className="chat-head">
            <Robot mood={mood} size={58} />
            <div><strong>John’s assistant</strong><small>AI replies can be wrong</small></div>
            <button aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="chat-log" ref={log} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={m.me ? 'me' : 'bot'}>
                {m.text}
                {m.link && <a href={m.link.url} target="_blank" rel="noreferrer">{m.link.label}</a>}
                {!m.me && /^Subject:/m.test(m.text) && <Draft text={m.text} />}
              </p>
            ))}
            {typing && <p className="bot dots" aria-label="Typing"><i /><i /><i /></p>}
          </div>
          <div className="chips">
            <button disabled={typing} onClick={() => ask('Help me write an email to John')}>Email John</button>
            <button onClick={() => save(messages)}>Save chat</button>
            <button onClick={() => (window.location.href = mailto('', 'My chat with John’s assistant', transcript(messages)))}>Email me this chat</button>
            {suggestions.map((s) => (
              <button key={s} disabled={typing} onClick={() => ask(s)}>{s}</button>
            ))}
          </div>
          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); ask(text) }}>
            <input ref={input} value={text} aria-label="Your question" placeholder="Ask about John" onChange={(e) => setText(e.target.value)} />
            <button type="submit" disabled={typing || !text.trim()}>Send</button>
          </form>
        </div>
      )}
      {!open && (
        <button className="chat-toggle" aria-label="Chat with John’s assistant" aria-expanded="false" onClick={() => { setOpen(true); setReaction('happy') }}>
          <span className="bubble" aria-hidden="true">Hi! Ask me 👋</span>
          <Robot size={110} />
        </button>
      )}
    </div>
  )
}

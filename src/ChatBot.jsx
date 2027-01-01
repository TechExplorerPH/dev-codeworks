import { useEffect, useRef, useState } from 'react'
import { reply, opening, start } from './reply.js'
import { searchWeb } from './web.js'
import { AI_URL, askAI } from './ai.js'
import './chat.css'

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([opening])
  const [suggestions, setSuggestions] = useState(start)
  const topic = useRef(null)
  const log = useRef(null)
  const input = useRef(null)

  // Only focus on devices with a mouse, so phones don't pop up the keyboard.
  useEffect(() => {
    if (open && window.matchMedia('(pointer: fine)').matches) input.current.focus()
  }, [open])

  // Keep the latest question at the top so long answers are read from the start.
  // The braces matter: an effect must not return the result of a scroll call.
  useEffect(() => {
    const box = log.current
    const last = box && [...box.querySelectorAll('.me')].pop()
    if (last) box.scrollTop = last.offsetTop - box.offsetTop
  }, [messages, typing, open])

  const ask = async (question) => {
    if (!question.trim() || typing) return
    const answer = reply(question, topic.current)
    setMessages((m) => [...m, { me: true, text: question }])
    setText('')
    setTyping(true)
    const pause = new Promise((done) => setTimeout(done, 600))
    // Verified links are answered directly. Everything else goes to the AI when
    // it is set up, and falls back to the built-in answers if it fails.
    let result
    if (AI_URL && !answer.link) {
      const history = [...messages.slice(1), { me: true, text: question }]
        .map((m) => ({ role: m.me ? 'user' : 'assistant', content: m.text }))
      result = await askAI(history).then((reply) => ({ text: reply }), () => null)
    }
    result ||= answer.search ? await searchWeb(question, answer.lang) : answer
    await pause
    topic.current = answer.topic || topic.current
    setMessages((m) => [...m, { me: false, text: result.text, link: result.link }])
    setSuggestions(answer.next)
    setTyping(false)
  }

  return (
    <div className="chat" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <div className="chat-box" role="dialog" aria-label="Ask about John">
          <div className="chat-head">
            <span className="avatar" aria-hidden="true">JEJ</span>
            <div><strong>John’s assistant</strong><small>{AI_URL ? 'AI replies can be wrong' : 'Automated · general questions go to Wikipedia'}</small></div>
            <button aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="chat-log" ref={log} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={m.me ? 'me' : 'bot'}>
                {m.text}
                {m.link && <a href={m.link.url} target="_blank" rel="noreferrer">{m.link.label}</a>}
              </p>
            ))}
            {typing && <p className="bot dots" aria-label="Typing"><i /><i /><i /></p>}
          </div>
          <div className="chips">
            {suggestions.map((s) => (
              <button key={s} disabled={typing} onClick={() => ask(s)}>{s}</button>
            ))}
          </div>
          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); ask(text) }}>
            <input ref={input} value={text} aria-label="Your question" placeholder="Ask me anything" onChange={(e) => setText(e.target.value)} />
            <button type="submit" disabled={typing || !text.trim()}>Send</button>
          </form>
        </div>
      )}
      {!open && (
        <button className="chat-toggle" aria-expanded="false" onClick={() => setOpen(true)}>💬 Ask about me</button>
      )}
    </div>
  )
}

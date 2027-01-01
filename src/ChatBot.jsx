import { useEffect, useRef, useState } from 'react'
import { reply, opening, start } from './reply.js'
import './chat.css'

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([opening])
  const [suggestions, setSuggestions] = useState(start)
  const topic = useRef(null)
  const timer = useRef(null)
  const log = useRef(null)
  const input = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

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

  const ask = (question) => {
    if (!question.trim() || typing) return
    const answer = reply(question, topic.current)
    setMessages((m) => [...m, { me: true, text: question }])
    setText('')
    setTyping(true)
    timer.current = setTimeout(() => {
      topic.current = answer.topic || topic.current
      setMessages((m) => [...m, { me: false, text: answer.text }])
      setSuggestions(answer.next)
      setTyping(false)
    }, Math.min(1400, 450 + answer.text.length * 3))
  }

  return (
    <div className="chat" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <div className="chat-box" role="dialog" aria-label="Ask about John">
          <div className="chat-head">
            <span className="avatar" aria-hidden="true">JEJ</span>
            <div><strong>John’s assistant</strong><small>Automated replies</small></div>
            <button aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="chat-log" ref={log} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={m.me ? 'me' : 'bot'}>{m.text}</p>
            ))}
            {typing && <p className="bot dots" aria-label="Typing"><i /><i /><i /></p>}
          </div>
          <div className="chips">
            {suggestions.map((s) => (
              <button key={s} disabled={typing} onClick={() => ask(s)}>{s}</button>
            ))}
          </div>
          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); ask(text) }}>
            <input ref={input} value={text} aria-label="Your question" placeholder="Type a question" onChange={(e) => setText(e.target.value)} />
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

import { about, strengths, journey, beyondCode, faqs } from './data.js'
import './about.css'
import { CardArt } from './Art.jsx'

const Cards = ({ items }) => (
  <div className="cards">
    {items.map(([title, text]) => (
      <article key={title}><CardArt name={title} /><h3>{title}</h3><p>{text}</p></article>
    ))}
  </div>
)

export function About() {
  return (
    <section id="about">
      <h2>About me</h2>
      <div>
        {about.map((p) => <p key={p}>{p}</p>)}
        <Cards items={strengths} />
      </div>
    </section>
  )
}

export function Journey() {
  return (
    <section id="journey">
      <h2>Career journey</h2>
      <ul className="journey">
        {journey.map(([year, role, company, focus]) => (
          <li key={year}>
            <strong>{year}</strong>
            <div>
              <h3>{role}</h3>
              <p className="muted">{company}</p>
              <p>{focus}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function BeyondCode() {
  return (
    <section id="beyond-code">
      <h2>Beyond coding</h2>
      <div><Cards items={beyondCode} /></div>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq">
      <h2>Common questions</h2>
      <div className="faq">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

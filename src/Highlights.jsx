import { useState } from 'react'
import './extras.css'
import { CardArt } from './Art.jsx'

const stats = [
  ['8+', 'years in software development'],
  ['4', 'organizations served'],
  ['3', 'OutSystems certifications'],
  ['2×', 'Best Developer of the Month, 2023'],
]

const work = [
  ['Low-code enterprise apps', 'Enterprise-grade applications built on OutSystems, with API integrations.'],
  ['Legacy modernization', 'Moving older systems to OutSystems so teams can keep improving them.'],
  ['Business systems', 'Programs for finance, human resources, manufacturing, and marketing.'],
  ['Reports and dashboards', 'SSRS reports, information dashboards, and end-user portals.'],
  ['SharePoint solutions', 'Sites, permissions, deployments, and end-user support.'],
  ['Team leadership', 'Guiding junior and mid-level developers and setting good practices.'],
]

const steps = [
  ['Understand', 'I work with business teams to learn their processes and analyze user requirements.'],
  ['Design', 'I turn requirements into flowcharts and functional and design specifications.'],
  ['Build', 'I develop applications, design databases, and integrate APIs.'],
  ['Test', 'I write test plans and test cases, debug, and run user acceptance testing.'],
  ['Deploy', 'I plan implementations and orchestrate software deployments.'],
  ['Support', 'I train users, maintain systems, and improve performance.'],
]

export function Intro() {
  const [done, setDone] = useState(false)
  if (done) return null
  return (
    <div className="intro" onClick={() => setDone(true)} onAnimationEnd={(e) => e.animationName === 'leave' && setDone(true)}>
      <code>&lt;JEJ /&gt;</code>
      <p>Building software that works for people</p>
      <div className="bar" />
    </div>
  )
}

export default function Highlights() {
  const [active, setActive] = useState(0)
  return (
    <>
      <ul className="stats">
        {stats.map(([value, label]) => (
          <li key={label}><strong>{value}</strong>{label}</li>
        ))}
      </ul>

      <section id="work">
        <h2>What I build</h2>
        <div className="cards">
          {work.map(([title, text]) => (
            <article key={title}><CardArt name={title} /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section id="process">
        <h2>How I deliver</h2>
        <div>
          <div className="steps">
            {steps.map(([name], i) => (
              <button key={name} aria-pressed={i === active} onClick={() => setActive(i)}>{i + 1}. {name}</button>
            ))}
          </div>
          <p key={active} className="step-text" aria-live="polite">{steps[active][1]}</p>
        </div>
      </section>
    </>
  )
}

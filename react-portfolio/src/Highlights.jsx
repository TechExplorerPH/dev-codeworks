import { useState } from 'react'
import './extras.css'

export const stats = [
  ['8+', 'years in software development'],
  ['4', 'organizations served'],
  ['3', 'OutSystems certifications'],
  ['2×', 'Best Developer of the Month, 2023'],
]

export const work = [
  ['Low-code enterprise apps', 'Enterprise-grade applications built on OutSystems, with API integrations.'],
  ['Legacy modernization', 'Moving older systems to OutSystems so teams can keep improving them.'],
  ['Business systems', 'Programs for finance, human resources, manufacturing, and marketing.'],
  ['Reports and dashboards', 'SSRS reports, information dashboards, and end-user portals.'],
  ['SharePoint solutions', 'Sites, permissions, deployments, and end-user support.'],
  ['Team leadership', 'Guiding junior and mid-level developers and setting good practices.'],
]

export const steps = [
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

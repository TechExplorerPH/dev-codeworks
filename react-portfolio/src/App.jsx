import { useState } from 'react'
import { profile, skills, experience, certifications, education, about, strengths, beyondCode } from './data.js'
import Icon from './Icon.jsx'
import { images, previews } from './images.js'
import { Intro, stats, work, steps } from './Highlights.jsx'
import { Faq } from './About.jsx'

const linkedin = 'https://www.linkedin.com/in/jegjimenez/'
const socials = [
  ['LinkedIn', linkedin],
  ['GitHub', 'https://github.com/TechExplorerPH'],
  ['OutSystems', 'https://www.outsystems.com/profile/lswfyvgigc/overview'],
]
const menu = [['Home', '#top'], ['About', '#about'], ['Projects', '#work'], ['Skills', '#skills'], ['Contact', '#contact']]

const categories = {
  'Low-code enterprise apps': 'OutSystems',
  'Legacy modernization': 'OutSystems',
  'Business systems': 'Enterprise',
  'Reports and dashboards': 'Data',
  'SharePoint solutions': 'Enterprise',
  'Team leadership': 'Leadership',
}

const External = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>
)

const Backdrop = ({ src }) => <img className="backdrop" src={src} alt="" />

const Section = ({ id, label, title, image, children }) => (
  <section id={id}>
    <Backdrop src={image} />
    <p className="eyebrow">// {label}</p>
    <h2>{title}</h2>
    {children}
  </section>
)

const Tabs = ({ options, active, onChange }) => (
  <div className="steps tabs">
    {options.map((o) => (
      <button key={o} type="button" aria-pressed={o === active} onClick={() => onChange(o)}>{o}</button>
    ))}
  </div>
)

const Socials = () => (
  <div className="text-links">
    {socials.map(([name, url]) => (
      <External key={name} href={url}>{name !== 'GitHub' && <Icon name={name} />}{name}</External>
    ))}
  </div>
)

// There is no mail server, so the form copies the message and opens LinkedIn.
function ContactForm() {
  const [status, setStatus] = useState('')
  const send = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const text = `Subject: ${f.subject}\n\n${f.message}\n\nFrom: ${f.name} (${f.email})`
    window.open(linkedin, '_blank', 'noopener')
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Message copied. Paste it into a LinkedIn message to John.')
    } catch {
      setStatus(`Copy this and send it on LinkedIn:\n\n${text}`)
    }
  }
  return (
    <form className="contact-form" onSubmit={send}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Subject
        <select name="subject">
          <option>Job opportunity</option>
          <option>Project inquiry</option>
          <option>OutSystems question</option>
          <option>Other</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows="5" required /></label>
      <button className="button" type="submit">Copy message and open LinkedIn</button>
      <p className="muted" role="status">{status}</p>
    </form>
  )
}

export default function App() {
  const [kind, setKind] = useState('All')
  const [group, setGroup] = useState('All')
  const [step, setStep] = useState(0)

  return (
    <>
      <Intro />
      <nav>
        <a href="#top" className="logo"><b>JEJ</b> John</a>
        <span>{menu.map(([name, href]) => <a key={name} href={href}>{name}</a>)}</span>
        <External href={linkedin} className="button connect">Let’s Connect</External>
      </nav>

      <main id="top">
        <header>
          <Backdrop src={images.hero} />
          <h1>Hi, I’m <em>John</em></h1>
          <p className="role">Building software that works for people</p>
          <p>{profile.role} delivering enterprise applications on OutSystems, with a full stack background from concept through to delivery.</p>
          <p className="actions">
            <a className="button" href="#work">View my work</a>
            <a className="button ghost" href="#contact">Contact me</a>
          </p>
          <Socials />
          <p className="muted">📍 {profile.location}</p>
          <a className="scroll-hint" href="#about">Scroll to explore ↓</a>
        </header>

        <Section id="about" image={images.about} label="01. About me" title="About me">
          <div className="two">
            <div>
              <img className="photo" src={images.profile} alt={profile.name} />
              {about.map((p) => <p key={p}>{p}</p>)}
              <ul className="chips-list">{strengths.map(([title]) => <li key={title}>{title}</li>)}</ul>
            </div>
            <div>
              <h3>Education</h3>
              {education.map(([course, school, years]) => (
                <p key={course}><strong>{course}</strong><br /><span className="muted">{school}, {years}</span></p>
              ))}
            </div>
          </div>
          <ul className="stats">
            {stats.map(([value, label]) => <li key={label}><strong>{value}</strong>{label}</li>)}
          </ul>
          <div id="experience">
            <h3>Experience</h3>
            {experience.map((job) => (
              <details key={job.company} className="job">
                <summary><strong>{job.role}</strong>, {job.company}<span className="muted">{job.dates}</span></summary>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </details>
            ))}
          </div>
          <h3 className="sub">Certifications and awards</h3>
          {certifications.map(([name, year]) => (
            <p className="row" key={name}><span>{name}</span><span className="muted">{year}</span></p>
          ))}
        </Section>

        <Section id="work" image={images.projects} label="02. Projects" title="What I build">
          <Tabs options={['All', ...new Set(Object.values(categories))]} active={kind} onChange={setKind} />
          <div className="cards">
            {work.filter(([title]) => kind === 'All' || categories[title] === kind).map(([title, text]) => (
              <article key={title}>
                <img className="preview" src={previews[work.findIndex(([t]) => t === title)]} alt="" />
                <span className="tag">{categories[title]}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <h3 className="sub">How I deliver</h3>
          <Tabs options={steps.map(([name]) => name)} active={steps[step][0]} onChange={(n) => setStep(steps.findIndex(([s]) => s === n))} />
          <p key={step} className="step-text" aria-live="polite">{steps[step][1]}</p>
          <h3 className="sub">Beyond coding</h3>
          <div className="cards">
            {beyondCode.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </Section>

        <Section id="skills" image={images.skills} label="03. Skills" title="My toolbox">
          <Tabs options={['All', ...Object.keys(skills)]} active={group} onChange={setGroup} />
          <ul className="toolbox">
            {Object.entries(skills)
              .filter(([name]) => group === 'All' || name === group)
              .flatMap(([name, items]) => items.map((item) => (
                <li key={item}><strong>{item}</strong><span className="muted">{name}</span></li>
              )))}
          </ul>
        </Section>

        <Section id="contact" image={images.contact} label="04. Contact" title="Let’s connect">
          <div className="two">
            <div>
              <p>Have a project, a role, or an OutSystems question? I’d be glad to hear from you.</p>
              <Socials />
              <p className="muted">📍 {profile.location}</p>
              <Faq />
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer>
        <Backdrop src={images.footer} />
        <h2>Thanks for visiting!</h2>
        <p className="logo"><b>JEJ</b> John</p>
        <p className="text-links">{menu.map(([name, href]) => <a key={name} href={href}>{name}</a>)}</p>
        <Socials />
        <p><a className="button" href="#contact">Send a message</a></p>
        <p className="muted">© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  )
}

import { profile, skills, experience, certifications, education } from './data.js'
import Icon from './Icon.jsx'
import { Banner } from './Art.jsx'
import Highlights, { Intro } from './Highlights.jsx'
import { About, Journey, BeyondCode, Faq } from './About.jsx'

const links = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jegjimenez/' },
  { name: 'OutSystems', url: 'https://www.outsystems.com/profile/lswfyvgigc/overview' },
]

const Section = ({ id, title, children }) => (
  <section id={id}>
    <h2>{title}</h2>
    <div>{children}</div>
  </section>
)

export default function App() {
  return (
    <>
      <Intro />
      <nav>
        <a href="#top">JEJ</a>
        <span>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </span>
      </nav>

      <main id="top">
        <header>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p>{profile.summary}</p>
          <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a className="button" href="#work">View my work</a>
            {links.map((l) => (
              <a className="button ghost" key={l.name} href={l.url} target="_blank" rel="noreferrer">
                <Icon name={l.name} />{l.name}
              </a>
            ))}
          </p>
        </header>

        <Banner />

        <Highlights />

        <About />

        <BeyondCode />

        <Journey />

        <Section id="experience" title="Experience">
          <ol>
            {experience.map((job) => (
              <li key={job.company}>
                <h3>{job.role}</h3>
                <p className="muted">{job.company}<br />{job.dates}</p>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3>{group}</h3>
              <p>{items.join(', ')}</p>
            </div>
          ))}
        </Section>

        <Section id="certifications" title="Certifications and awards">
          {certifications.map(([name, year]) => (
            <p className="row" key={name}><span>{name}</span><span className="muted">{year}</span></p>
          ))}
        </Section>

        <Section id="education" title="Education">
          {education.map(([course, school, years]) => (
            <div key={course}>
              <h3>{course}</h3>
              <p className="muted">{school}, {years}</p>
            </div>
          ))}
        </Section>

        <Faq />

        <Section id="contact" title="Let’s connect">
          <p>Have a project, a role, or an OutSystems question? Send me a message on LinkedIn.</p>
          <div className="socials">
            {links.map((l) => (
              <a key={l.name} href={l.url} target="_blank" rel="noreferrer" aria-label={l.name} title={l.name}>
                <Icon name={l.name} />
              </a>
            ))}
          </div>
        </Section>
      </main>
    </>
  )
}

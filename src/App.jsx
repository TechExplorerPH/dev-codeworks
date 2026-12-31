import { profile, skills, experience, certifications, education } from './data.js'
import Icon from './Icon.jsx'

const links = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jegjimenez/' },
  { name: 'OutSystems', url: 'https://www.outsystems.com/profile/lswfyvgigc/overview' },
]

const Section = ({ id, icon, title, children }) => (
  <section id={id}>
    <h2><span aria-hidden="true">{icon} </span>{title}</h2>
    <div>{children}</div>
  </section>
)

export default function App() {
  return (
    <>
      <nav>
        <a href="#top">JEJ</a>
        <span>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </span>
      </nav>

      <main id="top">
        <header>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p>{profile.summary}</p>
          <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a className="button" href={`mailto:${profile.email}`}>✉️ Email me</a>
            {links.map((l) => (
              <a className="button" key={l.name} href={l.url} target="_blank" rel="noreferrer">
                <Icon name={l.name} />{l.name}
              </a>
            ))}
          </p>
        </header>

        <Section id="experience" icon="💼" title="Experience">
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

        <Section id="skills" icon="🛠️" title="Skills">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3>{group}</h3>
              <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem 1.25rem' }}>
                {items.map((item) => (
                  <span key={item}><Icon name={item} />{item}</span>
                ))}
              </p>
            </div>
          ))}
        </Section>

        <Section id="certifications" icon="🏆" title="Certifications and awards">
          {certifications.map(([name, year]) => (
            <p className="row" key={name}><span>{name}</span><span className="muted">{year}</span></p>
          ))}
        </Section>

        <Section id="education" icon="🎓" title="Education">
          {education.map(([course, school, years]) => (
            <div key={course}>
              <h3>{course}</h3>
              <p className="muted">{school}, {years}</p>
            </div>
          ))}
        </Section>

        <Section id="contact" icon="📬" title="Contact">
          <p>✉️ <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          {links.map((l) => (
            <p key={l.name}>
              <Icon name={l.name} />
              <a href={l.url} target="_blank" rel="noreferrer">{l.name} profile</a>
            </p>
          ))}
          <p className="muted">📍 {profile.location}</p>
        </Section>
      </main>
    </>
  )
}

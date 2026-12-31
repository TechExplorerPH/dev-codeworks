import { profile, skills, experience, certifications, education } from './data.js'

const Section = ({ id, title, children }) => (
  <section id={id}>
    <h2>{title}</h2>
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
          <a className="button" href={`mailto:${profile.email}`}>Email me</a>
        </header>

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

        <Section id="contact" title="Contact">
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p className="muted">{profile.location}</p>
        </Section>
      </main>
    </>
  )
}

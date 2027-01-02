import { faqs } from './data.js'
import './about.css'

export function Faq() {
  return (
    <div className="faq" id="faq">
      <h3>Common questions</h3>
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
    </div>
  )
}

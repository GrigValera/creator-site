import { Section } from '../../shared/layout/Section'
import layout from '../../shared/layout/Section.module.css'
import { faq } from './faqContent'
import styles from './Faq.module.css'

export function Faq() {
  return <Section id="faq" titleId="faq-title" className={styles.faq}>
    <h2 id="faq-title" className={layout.heading}>Частые вопросы</h2>
    <div>{faq.map(([question, answer], index) => <details key={question}>
      <summary><span className={styles.number} aria-hidden="true">0{index + 1}</span><span className={styles.question}>{question}</span><span className={styles.toggle} aria-hidden="true">+</span></summary>
      <p>{answer}</p>
    </details>)}</div>
  </Section>
}

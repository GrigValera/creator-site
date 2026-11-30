import { Section, SectionIntro } from '../../shared/layout/Section'
import styles from './Portfolio.module.css'

export function Portfolio() {
  return <Section id="work" titleId="work-title">
    <SectionIntro titleId="work-title" label="04 / Работы" title="Показываем только завершённое" />
    <div className={styles.pending}>
      <span className={styles.index}>CREATOR / ПОРТФОЛИО</span>
      <p>Сейчас доводим проекты до рабочего запуска. Каждый появится здесь с действующим сценарием, содержанием и результатом, который можно проверить.</p>
      <span className={styles.end}>Скоро — первые работы</span>
    </div>
  </Section>
}

import { Section, SectionIntro } from '../../shared/layout/Section'
import layout from '../../shared/layout/Section.module.css'
import { works } from './portfolioContent'
import styles from './Portfolio.module.css'

export function Portfolio() {
  return <Section id="work" titleId="work-title">
    <SectionIntro titleId="work-title" label="Портфолио" title="Работы в действии" />
    <div className={styles.two}>
      {works.map(item => <article id={`work-${item.id}`} className={styles.work} key={item.id}>
        <a className={styles.screen} href={item.preview.url} target="_blank" rel="noopener" aria-label={`Посмотреть проект ${item.name}, в новой вкладке`}>
          <img src={item.image} alt={`Экран проекта ${item.name}`} loading="lazy" width={item.id === 'gestia' ? '1265' : '1200'} height={item.id === 'gestia' ? '720' : '600'} />
          <span>Смотреть проект <span aria-hidden="true">↗</span></span>
        </a>
        <div>
          <p className={layout.eyebrow}>{item.type}</p>
          <h3>{item.name}</h3>
          <p className={styles.description}>{item.task}</p>
        </div>
      </article>)}
    </div>
  </Section>
}

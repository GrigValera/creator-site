import { Section, SectionIntro } from '../../shared/layout/Section'
import layout from '../../shared/layout/Section.module.css'
import { solutions, services } from './offerContent'
import { FormatVisual } from './FormatVisual'
import styles from './Offers.module.css'

export function Solutions({ onSelect }) {
  return <Section id="solutions" titleId="solutions-title">
    <SectionIntro titleId="solutions-title" label="Запуск с нуля" title="Готовые форматы для старта" />
    <div className={styles.three}>
      {solutions.map((item, index) => <article className={styles.card} data-solution={item.id} key={item.id}>
        <FormatVisual type={item.id} />
        <span className={styles.index} aria-hidden="true">0{index + 1}</span>
        <p className={styles.cardType}>{item.type}</p>
        <h3>{item.title}</h3><p>{item.text}</p>
        <details className={styles.details}>
          <summary>Что входит в базу <span aria-hidden="true">+</span></summary>
          <ul className={styles.features}>{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          {item.materials && <p><strong>От вас:</strong> {item.materials}</p>}
          {item.additions && <p><strong>Отдельно:</strong> {item.additions}</p>}
        </details>
        <div className={styles.cardEstimate}>
          <a href="#estimate" className={layout.actionLink} onClick={() => onSelect('new', item.id)}>
            Подобрать состав<span className={layout.visuallyHidden}> — {item.title.toLowerCase()}</span>
          </a>
        </div>
      </article>)}
    </div>
  </Section>
}

export function Services({ onSelect }) {
  return <Section id="services" titleId="services-title">
    <SectionIntro titleId="services-title" label="Услуги" title="Доработки, интеграции и поддержка" />
    <div className={styles.serviceGrid}>
      {services.map((item, index) => <article className={styles.serviceCard} key={item.title}>
        <span className={styles.serviceIndex} aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p>
        <a href={item.href ?? '#estimate'} className={layout.actionLink}
          onClick={item.route ? () => onSelect(item.route, item.project) : undefined}>
          {item.href ? 'Обсудить задачу' : 'Оценить задачу'}<span className={layout.visuallyHidden}> — {item.title.toLowerCase()}</span>
        </a>
      </article>)}
    </div>
  </Section>
}

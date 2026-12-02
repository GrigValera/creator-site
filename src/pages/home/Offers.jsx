import { Section, SectionIntro } from '../../shared/layout/Section'
import layout from '../../shared/layout/Section.module.css'
import { solutions, services } from './offerContent'
import { FormatVisual } from './FormatVisual'
import { Action } from '../../shared/ui/Action'
import { Icon } from '../../shared/ui/Icon'
import styles from './Offers.module.css'

export function FormatCard({ item, href = '#estimate', onSelect }) {
  return <article className={styles.card} data-solution={item.id}>
    <FormatVisual type={item.id} />
    <div className={styles.cardBody}>
      <h3>{item.title}</h3>
      <dl className={styles.comparison}>
        <div><dt>Кому подходит</dt><dd>{item.audience}</dd></div>
        <div><dt>Что получите</dt><dd>{item.summary}</dd></div>
      </dl>
      <details className={styles.details}>
        <summary>
          Полный состав
          <Icon name="plus" size={20} />
          <span className={layout.visuallyHidden}> — {item.title}</span>
        </summary>
        <div className={styles.detailsBody}>
          <p><strong>Входит в базу</strong></p>
          <ul className={styles.features}>{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <p><strong>Обсуждаем отдельно</strong><br />{item.additions}</p>
          <p><strong>Что нужно от вас</strong><br />{item.materials}</p>
        </div>
      </details>
      <Action href={href} variant="outline" className={styles.cardAction} onClick={onSelect}>
        Подобрать состав<span className={layout.visuallyHidden}> — {item.title}</span>
      </Action>
    </div>
  </article>
}

export function Solutions({ onSelect }) {
  return <Section id="solutions" titleId="solutions-title" className={styles.formatsSection}>
    <SectionIntro titleId="solutions-title" label="Запуск с нуля" title="Готовые форматы">
      Сравните, что войдёт в первую версию сайта. Состав уточним под вашу задачу.
    </SectionIntro>
    <div className={styles.formatGrid}>
      {solutions.map(item => <FormatCard key={item.id} item={item} onSelect={() => onSelect('new', item.id)} />)}
    </div>
  </Section>
}

export function Services({ onSelect }) {
  return <Section id="services" titleId="services-title" className={styles.servicesSection}>
    <SectionIntro titleId="services-title" label="Услуги" title="Доработки, интеграции и поддержка" />
    <div className={styles.serviceGrid}>
      {services.map((item, index) => <article className={styles.serviceCard} key={item.title}>
        <span className={styles.serviceIndex} aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p>
        <a href={item.href ?? '#estimate'} className={layout.actionLink}
          onClick={item.route ? () => onSelect(item.route, item.project) : undefined}>
          {item.action ?? (item.href ? 'Обсудить задачу' : 'Оценить задачу')}<span className={layout.visuallyHidden}> — {item.title.toLowerCase()}</span>
        </a>
      </article>)}
    </div>
  </Section>
}

import { Section, SectionIntro } from '../../shared/layout/Section'
import styles from './TaskPaths.module.css'

const tasks = [
  {
    title: 'Нужен сайт или магазин',
    description: 'Поможем выбрать формат, чтобы представить услуги, получать заявки или продавать онлайн.',
    href: '#solutions',
    outcome: 'Лендинг · магазин · сайт услуг',
    action: 'Сравнить форматы',
  },
  {
    title: 'Сайт есть, но мало заявок',
    description: 'Посмотрим, где посетителю трудно найти нужное, связаться с вами или оформить заказ.',
    href: '#estimate', route: 'redesign',
    outcome: 'Редизайн и доработка',
    action: 'Подобрать работы',
  },
  {
    title: 'Нужно связать сайт и сервисы',
    description: 'Настроим передачу заявок в CRM, уведомления в боте или обмен с каталогом и учётной системой.',
    href: '#estimate', route: 'automation', project: 'integrate',
    outcome: 'Интеграции и автоматизация',
    action: 'Подобрать подключения',
  },
  {
    title: 'Нужно веб-приложение',
    description: 'Спроектируем личный кабинет, сервис записи или внутренний инструмент команды.',
    href: '#estimate', route: 'automation', project: 'app',
    outcome: 'Веб-приложение',
    action: 'Обсудить состав',
  },
]

export function TaskPaths({ onSelect }) {
  return <div className={styles.band}><Section id="tasks" titleId="tasks-title">
    <SectionIntro titleId="tasks-title" label="01 / Ваша задача" title="С чего начнём?">
      Выберите близкую ситуацию — покажем следующий шаг. Если задача другая, <a href="#contact">расскажите о ней</a>.
    </SectionIntro>
    <ul className={styles.grid}>
      {tasks.map(({ title, description, href, route, project, outcome, action }, index) => <li key={title}>
        <a href={href} className={styles.path} onClick={route ? () => onSelect(route, project) : undefined}>
          <span className={styles.number} aria-hidden="true">0{index + 1}</span>
          <span className={styles.copy}><strong>{title}</strong><span>{description}</span></span>
          <span className={styles.result}><span>{outcome}</span><b>{action}</b></span>
        </a>
      </li>)}
    </ul>
  </Section></div>
}

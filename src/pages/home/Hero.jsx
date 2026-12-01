import { RouteDiagram } from './RouteDiagram'
import { RouteSymbol } from './RouteSymbol'
import { Action } from '../../shared/ui/Action'
import layout from '../../shared/layout/Section.module.css'
import styles from './Hero.module.css'

export function Hero() {
  return <div className={styles.heroBand}>
    <section className={`${layout.bound} ${styles.hero}`} aria-labelledby="headline">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>САЙТЫ · СЕРВИСЫ · АВТОМАТИЗАЦИЯ</p>
        <h1 id="headline">
          <span className={styles.headlineLead}>Сайты и сервисы</span>{' '}
          <span className={styles.headlineAccent}><span className={styles.headlineDash}>—</span> от задачи до&nbsp;запуска.</span>
        </h1>
        <p className={styles.intro}>Создаём лендинги, магазины и веб-приложения. Обновляем действующие сайты и связываем нужные сервисы.</p>
        <div className={styles.actions}>
          <Action href="#tasks">Выбрать решение</Action>
        </div>
        <p className={styles.note}>Сначала разберёмся в запросе. Затем предложим состав работ.</p>
      </div>
      <RouteDiagram />
      <ol className={styles.mobileSteps} aria-label="Путь от задачи к запуску">
        {[
          ['task', 'Задача', 'Выясняем цель и ограничения.'],
          ['solution', 'Решение', 'Проектируем и собираем.'],
          ['launch', 'Запуск', 'Проверяем и запускаем.'],
        ].map(([kind, title, detail]) => <li key={kind}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><RouteSymbol kind={kind} /></svg>
          <div><strong>{title}</strong><p>{detail}</p></div>
        </li>)}
      </ol>
    </section>
  </div>
}

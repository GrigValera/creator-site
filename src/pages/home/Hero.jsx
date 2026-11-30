import { RouteDiagram } from './RouteDiagram'
import { Action } from '../../shared/ui/Action'
import layout from '../../shared/layout/Section.module.css'
import styles from './Hero.module.css'

export function Hero() {
  return <div className={styles.heroBand}>
    <div className={styles.rail} aria-hidden="true">
      <span>CREATOR / ЦИФРОВАЯ СТУДИЯ</span>
      <span>САЙТЫ · СЕРВИСЫ · ИНТЕГРАЦИИ</span>
    </div>
    <section className={`${layout.bound} ${styles.hero}`} aria-labelledby="headline">
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span className={styles.statusDot} /> ПРОЕКТИРУЕМ · ДИЗАЙНИМ · РАЗРАБАТЫВАЕМ</p>
        <h1 id="headline">Связываем задачу с <span>результатом.</span></h1>
        <p className={styles.intro}>Создаём сайты и веб-приложения, обновляем существующие проекты и соединяем сервисы. От первого разговора до работающего запуска.</p>
        <div className={styles.actions}>
          <Action href="#tasks">Найти решение</Action>
          <a className={styles.textLink} href="#contact">Обсудить задачу</a>
        </div>
        <p className={styles.note}>Первая консультация бесплатна. Готовое ТЗ не требуется.</p>
      </div>
      <RouteDiagram />
      <ol className={styles.mobileSteps} aria-label="Путь от задачи к запуску">
        <li><span>01 / ЗАДАЧА</span><strong>Разбираемся</strong><p>Выясняем цель, ограничения и нужный результат.</p></li>
        <li><span>02 / РЕШЕНИЕ</span><strong>Создаём</strong><p>Выбираем формат и собираем сайт или сервис.</p></li>
        <li><span>03 / ЗАПУСК</span><strong>Проверяем</strong><p>Проверяем сценарии и запускаем рабочий продукт.</p></li>
      </ol>
    </section>
  </div>
}

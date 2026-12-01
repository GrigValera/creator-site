import { RouteDiagram } from './RouteDiagram'
import { Action } from '../../shared/ui/Action'
import layout from '../../shared/layout/Section.module.css'
import styles from './Hero.module.css'

export function Hero() {
  return <div className={styles.heroBand}>
    <div className={styles.rail} aria-hidden="true">
      <span>CREATOR / ЦИФРОВАЯ СТУДИЯ</span>
      <span>ОТ ЗАПРОСА ДО ЗАПУСКА</span>
    </div>
    <section className={`${layout.bound} ${styles.hero}`} aria-labelledby="headline">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>САЙТЫ · СЕРВИСЫ · АВТОМАТИЗАЦИЯ</p>
        <h1 id="headline">Сайты и сервисы — <span>от задачи до запуска.</span></h1>
        <p className={styles.intro}>Создаём лендинги, магазины и веб-приложения. Обновляем действующие сайты и связываем нужные сервисы.</p>
        <div className={styles.actions}>
          <Action href="#tasks">Выбрать решение</Action>
          <a className={styles.textLink} href="#contact">Обсудить задачу</a>
        </div>
        <p className={styles.note}>Сначала разберёмся в запросе. Затем предложим состав работ.</p>
      </div>
      <RouteDiagram />
      <ol className={styles.mobileSteps} aria-label="Путь от задачи к запуску">
        <li><span>01 / ЗАДАЧА</span><strong>Разбираемся</strong><p>Выясняем цель и ограничения.</p></li>
        <li><span>02 / РЕШЕНИЕ</span><strong>Создаём</strong><p>Проектируем и собираем.</p></li>
        <li><span>03 / ЗАПУСК</span><strong>Проверяем</strong><p>Проверяем и запускаем.</p></li>
      </ol>
    </section>
  </div>
}

import { Action } from '../../shared/ui/Action'
import layout from '../../shared/layout/Section.module.css'
import styles from './Hero.module.css'

export function Hero() {
  return <div className={styles.heroBand}>
    <section className={`${layout.bound} ${styles.hero}`} aria-labelledby="headline">
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span className={styles.eyebrowLine} /> Цифровая студия CREATOR</p>
        <h1 id="headline">Сайты и сервисы <em>с характером.</em> Сделаны под вашу задачу.</h1>
        <div className={styles.heroBottom}>
          <p className={styles.intro}>Проектируем, создаём и запускаем лендинги, магазины, веб-приложения и интеграции.</p>
          <div className={styles.actions}>
            <Action href="#contact">Обсудить проект</Action>
            <a href="#solutions" className={styles.textLink}>Выбрать формат <span aria-hidden="true">↗</span></a>
            <small>Первичная консультация бесплатно</small>
          </div>
        </div>
      </div>
      <div className={styles.art} aria-hidden="true">
        <span className={styles.artTop}>CREATOR / DIGITAL STUDIO</span>
        <svg className={styles.artBolt} viewBox="0 0 400 520" focusable="false">
          <path d="M218 6 63 274h123l-28 240 179-297H214z" />
        </svg>
        <span className={styles.artBottom}>Идея <i /> Дизайн <i /> Запуск</span>
      </div>
      <div className={styles.baseline} aria-hidden="true"><span>01 / САЙТЫ</span><span>02 / ПРИЛОЖЕНИЯ</span><span>03 / ИНТЕГРАЦИИ</span></div>
    </section>
  </div>
}

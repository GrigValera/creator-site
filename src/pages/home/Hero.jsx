import { Action } from '../../shared/ui/Action'
import gestiaScreen from '../../assets/gestia-screen.jpg'
import shopScreen from '../../assets/shop-screen.jpg'
import layout from '../../shared/layout/Section.module.css'
import styles from './Hero.module.css'

const projects = [
  { id: 'gestia', name: 'Гестия', type: 'Лендинг услуг', image: gestiaScreen },
  { id: 'mymyshop', name: 'MyMyShop', type: 'Интернет-магазин', image: shopScreen },
]

export function Hero() {
  return <div className={styles.heroBand}>
    <section className={`${layout.bound} ${styles.hero}`} aria-labelledby="headline">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Цифровая студия CREATOR</p>
        <h1 id="headline">Создаём сайты, которые <span>работают на вашу задачу.</span></h1>
        <p className={styles.intro}>Лендинги, магазины, веб-приложения и интеграции — от первого разговора до рабочего запуска.</p>
        <div className={styles.actions}>
          <Action href="#contact">Обсудить проект</Action>
          <a href="#solutions" className={styles.textLink}>Выбрать формат</a>
        </div>
        <p className={styles.consultation}>Первичная консультация бесплатно</p>
      </div>
      <div className={styles.signature} aria-hidden="true">
        <svg viewBox="0 0 300 300" focusable="false"><path d="M177 19 65 157h79l-23 124 114-141h-80z" /></svg>
        <span>Идея<br />Дизайн<br />Запуск</span>
      </div>
      <div className={styles.workStrip} role="group" aria-label="Примеры работ">
        <p className={styles.stripLabel}>Посмотрите<br />наши проекты</p>
        {projects.map(project => <a key={project.id} href={`#work-${project.id}`} className={styles.projectLink}>
          <img src={project.image} alt="" width="320" height="180" loading="lazy" />
          <span><small>{project.type}</small><strong>{project.name}</strong></span>
        </a>)}
      </div>
    </section>
  </div>
}

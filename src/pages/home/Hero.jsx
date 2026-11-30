import { Action } from '../../shared/ui/Action'
import layout from '../../shared/layout/Section.module.css'
import styles from './Hero.module.css'

const entrance = 'M95 260H190V195H325V120'
const branches = [
  { path: `${entrance}H350V75H490V260H555`, exit: 'M325 120H350V75H490V260H555' },
  { path: `${entrance}H455V260H555`, exit: 'M325 120H455V260H555' },
  { path: `${entrance}H350V165H415V220H505V260H555`, exit: 'M325 120H350V165H415V220H505V260H555' },
]

function Gear({ x, y, radius, className }) {
  const teeth = Array.from({ length: 8 }, (_, index) => {
    const angle = index * Math.PI / 4
    const px = x + Math.cos(angle) * radius
    const py = y + Math.sin(angle) * radius
    return <rect key={index} x={px - 2.2} y={py - 3.8} width="4.4" height="7.6" rx="1"
      transform={`rotate(${index * 45 + 90} ${px} ${py})`} />
  })
  return <g className={className}>
    {teeth}<circle cx={x} cy={y} r={radius - 2} /><circle cx={x} cy={y} r="3.5" />
  </g>
}

function RouteDiagram() {
  return <div className={styles.diagram} aria-hidden="true">
    <div className={styles.diagramHeader}><span>ОТ ЗАДАЧИ К ЗАПУСКУ</span><span>01 — 03</span></div>
    <svg viewBox="0 0 650 390" className={styles.route} focusable="false">
      <path d={entrance} className={styles.basePath} />
      {branches.map((branch, index) => <path key={`branch-${index}`} d={branch.exit} className={styles.branchPath} />)}
      {branches.map((branch, index) => <path key={`trail-${index}`} d={branch.path} pathLength="1000"
        className={`${styles.trail} ${styles[`route${index}`]}`} />)}
      <g className={styles.plane}>
        <path d="M-13-7 14 0-13 7-6 0Z" /><path d="M-6 0 14 0" />
      </g>

      <g className={styles.taskIcon}>
        <rect x="58" y="223" width="74" height="74" rx="16" className={styles.iconTile} />
        <path d="M83 250c0-8 5-13 13-13s13 5 13 12c0 7-5 10-11 14-4 3-5 5-5 8" className={styles.iconLine} />
        <circle cx="93" cy="281" r="2.7" className={styles.iconDot} />
        <g className={styles.taskAccent}><path d="M70 244h-5m49-13 4-4m-51 48-4 4" /></g>
      </g>
      <g className={styles.solutionIcon}>
        <rect x="288" y="83" width="74" height="74" rx="16" className={styles.iconTile} />
        <Gear x={312} y={128} radius={14} className={styles.gearOne} />
        <Gear x={338} y={107} radius={11} className={styles.gearTwo} />
      </g>
      <g className={styles.launchIcon}>
        <rect x="518" y="223" width="74" height="74" rx="16" className={styles.iconTile} />
        <g className={styles.rocket}>
          <path className={styles.rocketBody} d="M555 234c-9 8-13 19-13 32l13-6 13 6c0-13-4-24-13-32Z" />
          <circle className={styles.rocketWindow} cx="555" cy="248" r="3.4" />
          <path d="m542 256-7 12 8-3m25-9 7 12-8-3m-12-5v11" />
        </g>
        <g className={styles.flame}>
          <path d="M555 273c-8 12-8 24 0 34 8-10 8-22 0-34Z" />
          <path className={styles.flameCore} d="M555 285c-3 5-3 11 0 16 3-5 3-11 0-16Z" />
        </g>
      </g>
    </svg>
    <ol className={styles.diagramLabels}>
      <li><span>01 / ЗАДАЧА</span><strong>Выясняем цель</strong></li>
      <li><span>02 / РЕШЕНИЕ</span><strong>Собираем продукт</strong></li>
      <li><span>03 / ЗАПУСК</span><strong>Проверяем работу</strong></li>
    </ol>
  </div>
}

export function Hero() {
  return <div className={styles.heroBand}>
    <section className={`${layout.bound} ${styles.hero}`} aria-labelledby="headline">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>CREATOR / ЦИФРОВАЯ СТУДИЯ</p>
        <h1 id="headline">Сайты и веб-приложения <em>под вашу задачу.</em></h1>
        <p className={styles.intro}>Создаём лендинги, магазины и веб-приложения. Обновляем сайты и подключаем сервисы. Помогаем определить состав проекта до начала работ.</p>
        <div className={styles.actions}>
          <Action href="#contact">Обсудить задачу</Action>
          <a href="#tasks" className={styles.textLink}>Посмотреть решения</a>
        </div>
        <p className={styles.note}>Первичная консультация бесплатно</p>
      </div>
      <RouteDiagram />
      <ol className={styles.mobileSteps} aria-label="Путь от задачи к запуску">
        <li><span>01 / ЗАДАЧА</span><strong>Выясняем цель</strong><p>Разбираем, что нужно бизнесу и клиенту.</p></li>
        <li><span>02 / РЕШЕНИЕ</span><strong>Собираем продукт</strong><p>Проектируем и создаём подходящий сайт или сервис.</p></li>
        <li><span>03 / ЗАПУСК</span><strong>Проверяем работу</strong><p>Проверяем сценарии и доводим проект до запуска.</p></li>
      </ol>
    </section>
  </div>
}

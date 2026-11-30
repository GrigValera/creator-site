import { Action } from '../../shared/ui/Action'
import layout from '../../shared/layout/Section.module.css'
import styles from './Hero.module.css'

const entry = 'M92 397H196V294H304V191'
const branches = [
  { route: `${entry}H331V171H383V126H502V364H552`, line: 'M338 171H383V126H502V364H552', name: 'upper' },
  { route: `${entry}H456V364H552`, line: 'M338 191H456V364H552', name: 'middle' },
  { route: `${entry}H331V211H396V271H493V364H552`, line: 'M338 211H396V271H493V364H552', name: 'lower' },
]

function Gear({ x, y, size, className }) {
  const teeth = Array.from({ length: 10 }, (_, i) => {
    const a = i * Math.PI / 5
    const r = size * .78
    return <rect key={i} x={x + Math.cos(a) * r - size * .12} y={y + Math.sin(a) * r - size * .12}
      width={size * .24} height={size * .24} rx="2" transform={`rotate(${i * 36} ${x + Math.cos(a) * r} ${y + Math.sin(a) * r})`} />
  })
  return <g className={className}>
    {teeth}<circle cx={x} cy={y} r={size * .66} /><circle cx={x} cy={y} r={size * .23} />
  </g>
}

function RouteDiagram() {
  return <div className={styles.diagram} aria-hidden="true">
    <span className={styles.diagramTop}>CREATOR / ОТ ЗАДАЧИ К ЗАПУСКУ</span>
    <svg viewBox="0 0 650 570" className={styles.route} focusable="false">
      <defs>
        <pattern id="route-grid" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0V38" fill="none" stroke="currentColor" strokeWidth=".7" /></pattern>
      </defs>
      <rect width="650" height="570" fill="url(#route-grid)" className={styles.grid} />
      <path d={entry} className={styles.basePath} />
      {branches.map(branch => <path key={branch.name} d={branch.line} className={styles.branchPath} />)}
      {branches.map((branch, i) => <path key={`${branch.name}-trail`} d={branch.route} pathLength="1000"
        className={`${styles.trail} ${styles[`route${i}`]}`} />)}
      <g className={styles.taskIcon}>
        <circle cx="92" cy="397" r="39" className={styles.iconDisc} />
        <path d="M76 386c0-12 8-20 19-20 11 0 19 7 19 17 0 10-8 13-15 18-4 3-5 5-5 10" className={styles.iconLine} />
        <circle cx="94" cy="422" r="2.5" className={styles.iconFill} />
        <path d="M69 370l-7-7m57 6 7-7" className={styles.iconLine} />
      </g>
      <g className={styles.solutionIcon}>
        <circle cx="304" cy="191" r="42" className={styles.iconDisc} />
        <Gear x={291} y={201} size={15} className={styles.gearOne} />
        <Gear x={316} y={179} size={12} className={styles.gearTwo} />
      </g>
      <g className={styles.launchIcon}>
        <circle cx="552" cy="364" r="41" className={styles.iconDisc} />
        <g className={styles.rocket}>
          <path d="M552 334c-11 9-15 22-15 38l15-7 15 7c0-16-4-29-15-38Z" className={styles.iconLine} />
          <circle cx="552" cy="350" r="4" className={styles.iconLine} />
          <path d="M537 361l-8 10 9-2m29-8 8 10-9-2m-14-4v11" className={styles.iconLine} />
        </g>
        <g className={styles.flame}>
          <path d="M552 373c-9 10-7 20 0 29 7-9 9-19 0-29Z" />
          <path d="M540 383l-3 13m27-13 3 13" />
        </g>
      </g>
      {branches.map((branch, i) => <g key={`${branch.name}-plane`} className={`${styles.plane} ${styles[`route${i}`]}`}
        style={{ offsetPath: `path('${branch.route}')` }}>
        <path d="M-15-8 15 0-15 8-8 0Z" /><path d="M-8 0 15 0" />
      </g>)}
      <g className={styles.stageText}>
        <text x="48" y="485">01 / ЗАДАЧА</text><text x="48" y="513" className={styles.stageTitle}>Выяснить</text>
        <text x="284" y="78">02 / РЕШЕНИЕ</text><text x="284" y="106" className={styles.stageTitle}>Собрать</text>
        <text x="487" y="470">03 / ЗАПУСК</text><text x="487" y="498" className={styles.stageTitle}>Проверить</text>
      </g>
    </svg>
    <span className={styles.diagramBottom}>ОДИН ВХОД <span>→</span> НЕСКОЛЬКО ПУТЕЙ К РЕЗУЛЬТАТУ</span>
  </div>
}

export function Hero() {
  return <div className={styles.heroBand}>
    <section className={`${layout.bound} ${styles.hero}`} aria-labelledby="headline">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>СТРАТЕГИЯ <span>—</span> ДИЗАЙН <span>—</span> РАЗРАБОТКА</p>
        <h1 id="headline">Связываем задачу с <em>результатом.</em></h1>
        <p className={styles.intro}>Подбираем формат, проектируем понятный путь клиента и доводим сайт или сервис до рабочего запуска.</p>
        <div className={styles.actions}>
          <Action href="#tasks">Найти решение</Action>
          <a href="#contact" className={styles.textLink}>Обсудить задачу</a>
        </div>
        <p className={styles.note}>Первичная консультация бесплатно</p>
      </div>
      <RouteDiagram />
      <ol className={styles.mobileSteps} aria-label="Путь от задачи к запуску">
        <li><span>01 / ЗАДАЧА</span><strong>Выяснить</strong><p>Разбираем, что нужно бизнесу и клиенту.</p></li>
        <li><span>02 / РЕШЕНИЕ</span><strong>Собрать</strong><p>Проектируем и создаём подходящий продукт.</p></li>
        <li><span>03 / ЗАПУСК</span><strong>Проверить</strong><p>Доводим сценарии до рабочего результата.</p></li>
      </ol>
    </section>
  </div>
}

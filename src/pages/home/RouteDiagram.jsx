import questionIdle from '../../assets/hero/question-idle.svg'
import questionActive from '../../assets/hero/question-active.svg'
import gearIdle from '../../assets/hero/gear-idle.svg'
import gearActive from '../../assets/hero/gear-active.svg'
import rocketIdle from '../../assets/hero/rocket-idle.svg'
import rocketActive from '../../assets/hero/rocket-active.svg'
import plane from '../../assets/hero/plane.svg'
import styles from './RouteDiagram.module.css'

const entrance = 'M110 365H230V185H350'
const variants = [
  { id: 'a', path: `${entrance}H455V90H575V325`, exit: 'M350 185H455V90H575V325', approach: 38.974, junction: 43.077, departure: 47.179 },
  { id: 'b', path: `${entrance}H470V365H535`, exit: 'M350 185H470V365H535', approach: 48.407, junction: 53.503, departure: 58.599 },
  { id: 'c', path: `${entrance}V445H575V405`, exit: 'M350 185V445H575V405', approach: 40.212, junction: 44.444, departure: 48.677 },
]

function IconImage({ href, x, y, width = 72, height = width, className }) {
  return <image href={href} x={x} y={y} width={width} height={height} className={className} />
}

function Stage({ name, x, y, children }) {
  return <g className={`${styles.stage} ${styles[name]}`}>
    <circle cx={x} cy={y} r="43" className={styles.stageHalo} />
    <g className={styles.coin}>
      <circle cx={x} cy={y} r="37" className={styles.stageDisc} />
      {children}
    </g>
  </g>
}

export function RouteDiagram() {
  return <div className={styles.diagram} aria-hidden="true">
    <div className={styles.diagramHeader}><span>ОТ ЗАДАЧИ К ЗАПУСКУ</span><span>01 — 03</span></div>
    <svg className={styles.map} viewBox="0 0 700 540" focusable="false">
      <defs>
        <pattern id="hero-route-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M44 0H0V44" fill="none" stroke="#9FCFB2" strokeWidth="1" opacity=".15" />
        </pattern>
        <linearGradient id="hero-route-trail" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#FFB58D" /><stop offset="1" stopColor="#FFE0B9" />
        </linearGradient>
      </defs>
      <rect width="700" height="540" fill="url(#hero-route-grid)" />
      <path d={entrance} className={styles.entryTrack} />
      {variants.map(({ id, exit }) => <path key={`track-${id}`} d={exit} className={styles.branchTrack} />)}
      <g className={styles.waypoints}>
        <circle cx="230" cy="365" r="4" /><circle cx="455" cy="90" r="4" />
        <circle cx="470" cy="365" r="4" /><circle cx="350" cy="445" r="4" />
      </g>
      {variants.map(({ id, path, approach, junction, departure }) =>
        <g key={id} className={`${styles.option} ${styles[`option${id}`]}`}
          style={{ '--approach': `${approach}%`, '--junction': `${junction}%`, '--departure': `${departure}%`, '--junction-dash': junction }}>
          <path d={path} pathLength="100" className={styles.trail} />
          <g className={styles.plane} style={{ offsetPath: `path('${path}')` }}>
            <IconImage href={plane} x={-24} y={-17} width={48} height={34} className={styles.planeImage} />
          </g>
        </g>)}
      <Stage name="task" x={110} y={365}>
        <IconImage href={questionIdle} x={74} y={329} className={styles.idleFace} />
        <IconImage href={questionActive} x={74} y={329} className={styles.activeFace} />
      </Stage>
      <Stage name="solution" x={350} y={185}>
        <g className={styles.idleFace}>
          <IconImage href={gearIdle} x={309} y={175} width={48} className={styles.gearLarge} />
          <IconImage href={gearIdle} x={346} y={146} width={38} className={styles.gearSmall} />
        </g>
        <g className={styles.activeFace}>
          <IconImage href={gearActive} x={309} y={175} width={48} className={`${styles.gearLarge} ${styles.gearForward}`} />
          <IconImage href={gearActive} x={346} y={146} width={38} className={`${styles.gearSmall} ${styles.gearReverse}`} />
        </g>
      </Stage>
      <Stage name="launch" x={575} y={365}>
        <IconImage href={rocketIdle} x={539} y={329} className={styles.idleFace} />
        <g className={styles.activeFace}>
          <g className={styles.flame}>
            <path d="M575 390c-9 11-10 22 0 34 10-12 9-23 0-34Z" fill="#FFB26F" />
            <path d="M575 400c-4 6-4 13 0 19 4-6 4-13 0-19Z" fill="#FFF0BF" />
          </g>
          <IconImage href={rocketActive} x={539} y={329} className={styles.liftingRocket} />
        </g>
      </Stage>
    </svg>
    <ol className={styles.labels}>
      <li><span>01 / ЗАДАЧА</span><strong>Понять запрос</strong></li>
      <li><span>02 / РЕШЕНИЕ</span><strong>Собрать путь</strong></li>
      <li><span>03 / ЗАПУСК</span><strong>Проверить результат</strong></li>
    </ol>
  </div>
}

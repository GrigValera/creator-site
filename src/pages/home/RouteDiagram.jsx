import questionIdle from '../../assets/hero/question-idle.svg'
import questionActive from '../../assets/hero/question-active.svg'
import gearIdle from '../../assets/hero/gear-idle.svg'
import gearActive from '../../assets/hero/gear-active.svg'
import rocketIdle from '../../assets/hero/rocket-idle.svg'
import rocketActive from '../../assets/hero/rocket-active.svg'
import planeEntry from '../../assets/hero/plane-entry.svg'
import planeExit from '../../assets/hero/plane-exit.svg'
import styles from './RouteDiagram.module.css'

const entrance = 'M110 365H230V185H350'
const variants = [
  { id: 'a', path: `${entrance}H455V90H575V325`, exit: 'M350 185H455V90H575V325', junction: 43.077 },
  { id: 'b', path: `${entrance}H470V365H535`, exit: 'M350 185H470V365H535', junction: 53.503 },
  { id: 'c', path: `${entrance}V445H575V405`, exit: 'M350 185V445H575V405', junction: 44.444 },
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
    <div className={styles.diagramHeader}><span>КАК МЫ РАБОТАЕМ</span><span>ОДИН ВХОД · НЕСКОЛЬКО ПУТЕЙ</span></div>
    <svg className={styles.map} viewBox="0 0 700 540" focusable="false">
      <defs>
        <pattern id="hero-route-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M44 0H0V44" fill="none" stroke="#9FCFB2" strokeWidth="1" opacity=".15" />
        </pattern>
      </defs>
      <rect width="700" height="540" fill="url(#hero-route-grid)" />
      <path d={entrance} className={styles.entryTrack} />
      {variants.map(({ id, exit }) => <path key={`track-${id}`} d={exit} className={styles.branchTrack} />)}
      <g className={styles.waypoints}>
        <circle cx="230" cy="365" r="4" /><circle cx="455" cy="90" r="4" />
        <circle cx="470" cy="365" r="4" /><circle cx="350" cy="445" r="4" />
      </g>
      {variants.map(({ id, path, exit, junction }) =>
        <g key={id} className={`${styles.option} ${styles[`option${id}`]}`}
          style={{ '--junction': `${junction}%` }}>
          <path d={entrance} pathLength="100" className={styles.entryTrail} />
          <path d={exit} pathLength="100" className={styles.exitTrail} />
          <g className={styles.plane} style={{ offsetPath: `path('${path}')` }}>
            <IconImage href={planeEntry} x={-27} y={-19} width={54} height={38} className={styles.entryPlane} />
            <IconImage href={planeExit} x={-27} y={-19} width={54} height={38} className={styles.exitPlane} />
          </g>
        </g>)}
      <Stage name="task" x={110} y={365}>
        <IconImage href={questionIdle} x={74} y={329} className={styles.idleFace} />
        <g className={styles.activeFace}><IconImage href={questionActive} x={74} y={329} className={styles.questionMotion} /></g>
      </Stage>
      <Stage name="solution" x={350} y={185}>
        <g className={styles.idleFace}>
          <IconImage href={gearIdle} x={320} y={175} width={36} className={styles.gearLarge} />
          <IconImage href={gearIdle} x={350} y={161} width={28} className={styles.gearSmall} />
        </g>
        <g className={styles.activeFace}>
          <IconImage href={gearActive} x={320} y={175} width={36} className={`${styles.gearLarge} ${styles.gearForward}`} />
          <IconImage href={gearActive} x={350} y={161} width={28} className={`${styles.gearSmall} ${styles.gearReverse}`} />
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
      <g className={styles.mapLabels}>
        <text x="56" y="440" className={styles.mapIndex}>01 / ЗАДАЧА</text>
        <text x="56" y="469" className={styles.mapTitle}>Выяснить</text>
        <text x="292" y="72" className={styles.mapIndex}>02 / РЕШЕНИЕ</text>
        <text x="292" y="104" className={styles.mapTitle}>Собрать</text>
        <text x="516" y="440" className={styles.mapIndex}>03 / ЗАПУСК</text>
        <text x="516" y="469" className={styles.mapTitle}>Проверить</text>
      </g>
    </svg>
  </div>
}

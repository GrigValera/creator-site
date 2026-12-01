import { useState } from 'react'
import { PaperPlane } from '../../shared/ui/PaperPlane'
import { RouteSymbol } from './RouteSymbol'
import styles from './RouteDiagram.module.css'

// Coordinates are shared by the drawn paths and the CSS motion path.
const approach = 'M80 320H168V208H278'
const entryLength = 88 + 112 + 110
const branches = [
  { id: 'upper', segments: 'V96H534V320', length: 112 + 256 + 224 },
  { id: 'center', segments: 'H426V320H534', length: 148 + 112 + 108 },
  { id: 'lower', segments: 'V402H534V320', length: 194 + 256 + 82 },
]

function Stage({ kind, x, y, label, labelY }) {
  return <g transform={`translate(${x} ${y})`} className={styles[kind]}>
    <circle r="38" className={styles.disc} />
    <g className={styles.faces}>
      <svg x="-24" y="-24" width="48" height="48" viewBox="0 0 24 24" className={styles.idle}>
        <RouteSymbol kind={kind} />
      </svg>
      <svg x="-24" y="-24" width="48" height="48" viewBox="0 0 24 24" className={styles.active}>
        <RouteSymbol kind={kind} active animated />
      </svg>
    </g>
    <text y={labelY} textAnchor="middle" className={styles.label}>{label}</text>
  </g>
}

export function RouteDiagram() {
  const [paused, setPaused] = useState(false)
  return <div className={styles.diagram} data-paused={paused}>
    <svg className={styles.map} viewBox="0 0 620 490" role="img" aria-label="Задача, решение, запуск: один вход и три возможных пути от решения к запуску.">
      <path d={approach} className={styles.track} />
      {branches.map(({ id, segments }) => <path key={id} d={`M278 208${segments}`} className={styles.branch} />)}
      <g className={styles.waypoints} aria-hidden="true">
        <circle cx="168" cy="208" r="3" /><circle cx="534" cy="96" r="3" />
        <circle cx="426" cy="320" r="3" /><circle cx="534" cy="402" r="3" />
      </g>
      {branches.map(({ id, segments, length }) => <g key={id} data-branch={id} className={styles.flightVariant} aria-hidden="true"
        style={{
          '--junction': `${100 * entryLength / (entryLength + length)}%`,
          '--flight-path': `path('${approach}${segments}')`,
        }}>
        <path d={approach} pathLength="100" className={styles.entryTrail} />
        <path d={`M278 208${segments}`} pathLength="100" className={styles.exitTrail} />
        <g className={styles.plane} data-flight-marker="">
          <g transform="translate(-15 -15)"><PaperPlane size={30} /></g>
        </g>
      </g>)}
      <Stage kind="task" x={80} y={320} label="Задача" labelY={67} />
      <Stage kind="solution" x={278} y={208} label="Решение" labelY={-52} />
      <Stage kind="launch" x={534} y={320} label="Запуск" labelY={-52} />
    </svg>
    <button className={styles.motionControl} type="button" onClick={() => setPaused(value => !value)}>
      {paused ? 'Продолжить анимацию' : 'Пауза анимации'}
    </button>
  </div>
}

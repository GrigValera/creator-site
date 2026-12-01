import { useId, useState } from 'react'
import { PaperPlane } from '../../shared/ui/PaperPlane'
import { RouteSymbol } from './RouteSymbol'
import styles from './RouteDiagram.module.css'

// A quadratic right-angle turn replaces two straight segments of this radius.
const cornerLoss = 10 * (2 - (1 + Math.asinh(1) / Math.SQRT2))
const approach = 'M80 320H158Q168 320 168 310V218Q168 208 178 208H278'
const entryLength = 310 - 2 * cornerLoss
const branches = [
  { id: 'upper', segments: 'V106Q278 96 288 96H524Q534 96 534 106V320', length: 592 - 2 * cornerLoss },
  { id: 'center', segments: 'H416Q426 208 426 218V310Q426 320 436 320H534', length: 368 - 2 * cornerLoss },
  { id: 'lower', segments: 'V420Q278 430 288 430H524Q534 430 534 420V320', length: 588 - 2 * cornerLoss },
]

function Stage({ kind, x, y, sequence, label, caption }) {
  const captionMask = useId()
  const [captionX, captionY, captionWidth] = caption
  return <g transform={`translate(${x} ${y})`} className={styles[kind]} data-stage={kind}>
    <circle r="46" className={styles.halo} />
    <g className={styles.coin} data-coin="">
      <g className={styles.front} data-face="front">
        <circle r="38" className={styles.disc} />
        <svg x="-24" y="-24" width="48" height="48" viewBox="0 0 24 24">
          <RouteSymbol kind={kind} />
        </svg>
      </g>
      <g className={styles.back} data-face="back">
        <circle r="38" className={styles.disc} />
        <svg x="-24" y="-24" width="48" height="48" viewBox="0 0 24 24">
          <RouteSymbol kind={kind === 'launch' ? 'platform' : kind} active animated={kind === 'solution'} />
        </svg>
      </g>
    </g>
    <path d="M0-36v72" className={styles.coinEdge} />
    <g transform={`translate(${captionX} ${captionY})`} className={styles.stageCaption}>
      <rect width={captionWidth} height="34" rx="5" className={styles.caption} />
      <text x="10" y="22" className={styles.sequence}>{sequence}</text>
      <path d="M32 9v16" className={styles.separator} />
      <clipPath id={captionMask}>
        <rect x="42" width="0" height="34" className={styles.captionInk}
          style={{ '--caption-width': `${captionWidth - 46}px`, '--letters': label.length }} data-caption-ink="" />
      </clipPath>
      <text x="42" y="22" className={styles.label} clipPath={`url(#${captionMask})`}>{label}</text>
    </g>
  </g>
}

export function RouteDiagram() {
  const [paused, setPaused] = useState(false)
  return <div className={styles.diagram} data-paused={paused}>
    <svg className={styles.map} viewBox="0 0 620 490" role="img" aria-label="Задача, решение, запуск: один вход и три возможных пути от решения к запуску.">
      <path d={approach} className={styles.track} />
      {branches.map(({ id, segments }) => <path key={id} d={`M278 208${segments}`} className={styles.branch} />)}
      <g aria-hidden="true" className={styles.ascentGuide}>
        <path d="M514 54V274M554 54V274" />
        <path d="M505 58h58M510 121h48M510 184h48M510 247h48" />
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
      <Stage kind="task" x={80} y={320} sequence="01" label="Уточняем задачу" caption={[-62, 52, 169]} />
      <Stage kind="solution" x={278} y={208} sequence="02" label="Собираем решение" caption={[-199, -74, 190]} />
      <Stage kind="launch" x={534} y={320} sequence="03" label="Запускаем продукт" caption={[-217, 48, 185]} />
      <g transform="translate(534 320)" aria-hidden="true">
        <g className={styles.ascent} data-rocket-flight="">
          <path className={styles.exhaust} d="M0 22V125" />
          <svg x="-24" y="-28" width="48" height="48" viewBox="0 0 24 24" overflow="visible">
            <RouteSymbol kind="launch" active animated />
          </svg>
        </g>
      </g>
    </svg>
    <button className={styles.motionControl} type="button" onClick={() => setPaused(value => !value)}>
      {paused ? 'Продолжить анимацию' : 'Пауза анимации'}
    </button>
  </div>
}

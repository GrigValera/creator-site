import styles from './RouteDiagram.module.css'

// One shared approach and three forward exits. The selected exit changes once per cycle.
const approach = 'M112 422H202V342H328V244'
const exits = [
  { id: 'a', path: 'M328 244H414V148H562V418', full: `${approach}H414V148H562V418`, junction: '39%' },
  { id: 'b', path: 'M328 244H460V340H562V418', full: `${approach}H460V340H562V418`, junction: '50%' },
  { id: 'c', path: 'M328 244V350H474V418H562', full: `${approach}V350H474V418H562`, junction: '50%' },
]

function Gear({ x, y, small = false, active = false }) {
  const radius = small ? 13 : 18
  const points = Array.from({ length: 32 }, (_, index) => {
    const angle = -Math.PI / 2 + index * Math.PI / 16
    const r = index % 4 < 2 ? radius : radius - 4
    return `${index ? 'L' : 'M'}${(Math.cos(angle) * r).toFixed(2)} ${(Math.sin(angle) * r).toFixed(2)}`
  }).join(' ') + 'Z'
  return <g transform={`translate(${x} ${y})`}>
    <g className={active ? small ? styles.gearReverse : styles.gearForward : undefined}>
      <path d={points} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <circle r={small ? 4 : 5.5} fill="none" stroke="currentColor" strokeWidth="2.5" />
    </g>
  </g>
}

function Question({ active = false }) {
  return <g className={active ? styles.questionWake : undefined} fill="none" stroke="currentColor" strokeLinecap="round">
    <path d="M-16-10c0-11 7-18 17-18 10 0 17 6 17 15 0 8-5 12-12 17-5 4-6 7-6 12" strokeWidth="5" />
    <circle cy="29" r="3.5" fill="currentColor" stroke="none" />
    <path d="M-30-25l-5-6m63 7 5-6M-31 13l-7 4" strokeWidth="2.2" opacity=".7" />
  </g>
}

function Launch({ active = false }) {
  return <g className={active ? styles.launchBurst : undefined} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0-28v15M0 11v17M-28 0h15M13 0h15M-20-20l10 10m20 20 10 10m0-40L10-10m-20 20-10 10" strokeWidth="2.6" />
    <path d="M0-12 3-3l9 3-9 3-3 9-3-9-9-3 9-3Z" fill="currentColor" stroke="none" />
    {active && <g className={styles.confetti} stroke="none" fill="currentColor">
      <circle cx="-29" cy="-29" r="2.5" /><circle cx="29" cy="-24" r="2" />
      <circle cx="-32" cy="24" r="2" /><path d="m30 25 4-2 2 4-4 2Z" />
      <path d="m-12-36 5-2 2 5-5 2Zm25 68 5-2 2 5-5 2Z" />
    </g>}
  </g>
}

function Stage({ kind, x, y, children, activeChildren }) {
  return <g className={`${styles.stage} ${styles[kind]}`}>
    <circle cx={x} cy={y} r="49" className={styles.stageHalo} />
    <g className={styles.coin}>
      <circle cx={x} cy={y} r="43" className={styles.stageDisc} />
      <g transform={`translate(${x} ${y})`}>
        <g className={styles.idleFace}>{children}</g>
        <g className={styles.activeFace}>{activeChildren}</g>
      </g>
    </g>
  </g>
}

function PaperPlane() {
  return <g className={styles.planeShape}>
    <path d="M-19-12 22 0-19 12-8 1Z" fill="currentColor" />
    <path d="M-8 1 22 0-3 6" fill="none" stroke="#17362d" strokeWidth="1.6" strokeLinejoin="round" />
  </g>
}

export function RouteDiagram() {
  return <div className={styles.diagram} role="img" aria-label="Задача поступает в решение. После работы бумажный самолётик летит одним из трёх разных путей к запуску.">
    <div className={styles.diagramHeader}><span>ОТ ЗАПРОСА ДО РАБОЧЕГО ПРОДУКТА</span><span>01 — 03</span></div>
    <svg className={styles.map} viewBox="0 0 680 600" focusable="false" aria-hidden="true">
      <path d={approach} className={styles.entryTrack} />
      {exits.map(({ id, path }) => <path key={id} d={path} className={styles.branchTrack} />)}
      <g className={styles.waypoints}><circle cx="202" cy="342" r="3" /><circle cx="414" cy="148" r="3" /><circle cx="460" cy="340" r="3" /><circle cx="474" cy="418" r="3" /></g>
      {exits.map(({ id, path, full, junction }) => <g key={id} className={`${styles.option} ${styles[`option${id}`]}`} style={{ '--junction': junction, '--flight-path': `path('${full}')` }}>
        <path d={approach} pathLength="100" className={styles.entryTrail} />
        <path d={path} pathLength="100" className={styles.exitTrail} />
        <g className={styles.plane}><PaperPlane /></g>
      </g>)}
      <Stage kind="task" x={112} y={422} children={<Question />} activeChildren={<Question active />} />
      <Stage kind="solution" x={328} y={244}
        children={<g className={styles.gears}><Gear x={-10} y={8} /><Gear x={17} y={-14} small /></g>}
        activeChildren={<g className={styles.gears}><Gear x={-10} y={8} active /><Gear x={17} y={-14} small active /></g>} />
      <Stage kind="launch" x={562} y={418} children={<Launch />} activeChildren={<Launch active />} />
      <g className={styles.mapLabels}>
        <text x="55" y="508" className={styles.mapIndex}>01 / ЗАДАЧА</text>
        <text x="55" y="539" className={styles.mapTitle}>Разбираемся</text>
        <text x="266" y="107" className={styles.mapIndex}>02 / РЕШЕНИЕ</text>
        <text x="266" y="138" className={styles.mapTitle}>Создаём</text>
        <text x="505" y="508" className={styles.mapIndex}>03 / ЗАПУСК</text>
        <text x="505" y="539" className={styles.mapTitle}>Проверяем</text>
      </g>
    </svg>
    <p className={styles.diagramFooter}>Один запрос <span /> разные способы воплощения</p>
  </div>
}

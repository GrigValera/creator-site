import styles from './RouteDiagram.module.css'

const WHEEL = 'M7.61 -2.47L7.85 -1.55L10.88 -1.65L10.88 1.65L7.85 1.55L7.61 2.47L7.26 3.36L9.77 5.06L7.83 7.73L5.44 5.87L4.70 6.47L3.90 6.99L4.93 9.83L1.79 10.85L0.95 7.94L0.00 8.00L-0.95 7.94L-1.79 10.85L-4.93 9.83L-3.90 6.99L-4.70 6.47L-5.44 5.87L-7.83 7.73L-9.77 5.06L-7.26 3.36L-7.61 2.47L-7.85 1.55L-10.88 1.65L-10.88 -1.65L-7.85 -1.55L-7.61 -2.47L-7.26 -3.36L-9.77 -5.06L-7.83 -7.73L-5.44 -5.87L-4.70 -6.47L-3.90 -6.99L-4.93 -9.83L-1.79 -10.85L-0.95 -7.94L-0.00 -8.00L0.95 -7.94L1.79 -10.85L4.93 -9.83L3.90 -6.99L4.70 -6.47L5.44 -5.87L7.83 -7.73L9.77 -5.06L7.26 -3.36ZM4 0a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z'

const PINION = 'M7.39 -3.06L7.76 -1.93L10.81 -2.06L10.81 2.06L7.76 1.93L7.39 3.06L6.85 4.13L9.10 6.18L6.18 9.10L4.13 6.85L3.06 7.39L1.93 7.76L2.06 10.81L-2.06 10.81L-1.93 7.76L-3.06 7.39L-4.13 6.85L-6.18 9.10L-9.10 6.18L-6.85 4.13L-7.39 3.06L-7.76 1.93L-10.81 2.06L-10.81 -2.06L-7.76 -1.93L-7.39 -3.06L-6.85 -4.13L-9.10 -6.18L-6.18 -9.10L-4.13 -6.85L-3.06 -7.39L-1.93 -7.76L-2.06 -10.81L2.06 -10.81L1.93 -7.76L3.06 -7.39L4.13 -6.85L6.18 -9.10L9.10 -6.18L6.85 -4.13ZM4 0a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z'

function Gear({ small = false, active = false, animated = false }) {
  const gear = small ? PINION : WHEEL
  const transform = small ? 'translate(17.8 8.3) scale(.4583)' : 'translate(7.5 14) scale(.5833)'
  return <g transform={transform}>
    <g className={animated ? (small ? styles.pinion : styles.wheel) : undefined} transform={active && !animated ? (small ? 'rotate(-22.25)' : 'rotate(17)') : undefined}>
      <path fill="currentColor" fillRule="evenodd" d={gear} transform={small ? 'rotate(22.5)' : undefined} />
    </g>
  </g>
}

export function RouteSymbol({ kind, active = false, animated = false }) {
  if (kind === 'task') return active ? <><path d="M12 6v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><circle cx="12" cy="18" r="1.1" fill="currentColor"/></> : <><path d="M8.5 8.4a3.6 3.6 0 0 1 7 .9c0 2.7-3.5 2.8-3.5 5.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="18" r="1.1" fill="currentColor"/></>
  if (kind === 'solution') return <><Gear active={active} animated={animated} /><Gear small active={active} animated={animated} /></>
  return <g className={animated ? styles.liftoff : undefined} transform={active ? 'translate(0 -1)' : 'translate(0 2)'}>
    <path d="M12 2.2c2.8 2.1 4.2 5.05 4.2 8.7l2.45 3.55v2.35l-4.3-1.2h-4.7l-4.3 1.2v-2.35l2.45-3.55c0-3.65 1.4-6.6 4.2-8.7Z M13.55 8.8a1.55 1.55 0 1 0-3.1 0 1.55 1.55 0 1 0 3.1 0Z" fill="currentColor" fillRule="evenodd"/>
    {active && <path className={styles.flame} fill="var(--color-primary-active)" d="M10 18.4h4c.35 1.3-.55 3.42-2 4.55-1.45-1.13-2.35-3.25-2-4.55Z" />}
    {!active && <path d="M6 18h12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
  </g>
}

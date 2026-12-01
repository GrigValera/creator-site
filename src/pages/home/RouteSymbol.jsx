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
  if (kind === 'task') return <g stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
    <path d="M6.2 3.8h8.1l3.5 3.5v13H6.2z" fill="currentColor" fillOpacity=".09" strokeWidth="1.25" />
    <path d="M14.3 3.8v3.6h3.5" fill="none" strokeWidth="1.1" />
    {active
      ? <path d="m9.3 13.5 1.8 1.8 3.7-4.1" fill="none" strokeWidth="1.65" />
      : <g fill="none" strokeWidth="1.4">
        <path d="M10 10.9c.1-1.2 1-1.7 2-1.7 1.15 0 2 .66 2 1.63 0 .95-.63 1.26-1.21 1.62-.52.34-.79.66-.79 1.17" />
        <path d="M12 15.8h.02" />
      </g>}
  </g>
  if (kind === 'solution') return <><Gear active={active} animated={animated} /><Gear small active={active} animated={animated} /></>
  if (kind === 'platform') return <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 15.5h15l-1.5 3h-12zM8 18.5l-1 2m9-2 1 2M9 12.5h6" />
    <path d="M12 5.5v4m-2-2 2-2 2 2" opacity=".75" />
  </g>
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g className={animated ? styles.liftoff : undefined}>
      <path d="M12 2.4C9.5 4.3 8.3 7.3 8.3 11.4l.55 4.2h6.3l.55-4.2C15.7 7.3 14.5 4.3 12 2.4Z" fill="currentColor" fillOpacity=".13" stroke="currentColor" strokeWidth="1.45" />
      <path d="m8.4 11-2.35 2.3-.65 3.02 3.45-.72m6.75-4.6 2.35 2.3.65 3.02-3.45-.72M10.4 15.65v1.15h3.2v-1.15" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="12" cy="8.6" r="1.55" stroke="currentColor" strokeWidth="1.25" />
      {active && <g className={styles.flame}>
        <path d="M9.8 17.9h4.4c.4 1.5-1.2 4-2.2 5.3-1-1.3-2.6-3.8-2.2-5.3Z" fill="var(--color-primary-active)" />
        <path d="M11.1 17.9h1.8c.18.8-.38 2.15-.9 3-.52-.85-1.08-2.2-.9-3Z" fill="var(--color-text-on-dark)" />
      </g>}
    </g>
    {!active && <path d="M6.5 20.1h11M8.4 20.1v1.1m7.2-1.1v1.1" stroke="currentColor" strokeWidth="1.15" opacity=".8" />}
  </g>
}

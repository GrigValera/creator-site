import styles from './FormatVisual.module.css'

function Landing() {
  return <svg viewBox="0 0 560 300" role="img" aria-label="Схема одностраничного сайта">
    <rect x="30" y="28" width="500" height="244" rx="8" fill="var(--color-illustration-paper)" />
    <path d="M30 66H530" stroke="var(--color-illustration-ink)" strokeWidth="2" />
    <circle cx="49" cy="47" r="4" fill="var(--color-primary)" /><circle cx="63" cy="47" r="4" fill="var(--color-secondary)" />
    <path d="M90 47h65m284 0h26m10 0h25" stroke="var(--color-illustration-ink)" strokeWidth="4" strokeLinecap="round" />
    <rect x="48" y="85" width="303" height="165" rx="3" fill="var(--color-surface-dark)" />
    <path d="M66 105h81M66 123h220M66 143h183" stroke="var(--color-text-on-dark)" strokeWidth="8" strokeLinecap="round" />
    <rect x="66" y="182" width="95" height="28" rx="3" fill="var(--color-primary)" />
    <rect x="372" y="85" width="139" height="67" rx="3" fill="var(--color-illustration-soft)" />
    <rect x="372" y="162" width="139" height="88" rx="3" fill="var(--color-secondary)" />
    <path d="M387 104h84m-84 16h54m-54 62h81m-81 16h58" stroke="var(--color-illustration-ink)" strokeWidth="6" strokeLinecap="round" />
    <path d="M443 236v24m-10-10 10 10 10-10" fill="none" stroke="var(--color-illustration-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function Shop() {
  return <svg viewBox="0 0 560 300" role="img" aria-label="Схема каталога и корзины">
    <rect x="30" y="28" width="500" height="244" rx="8" fill="var(--color-background)" />
    <path d="M30 66H530" stroke="var(--color-illustration-ink)" strokeWidth="2" />
    <circle cx="49" cy="47" r="4" fill="var(--color-primary)" /><circle cx="63" cy="47" r="4" fill="var(--color-secondary)" />
    <path d="M94 47h70m284 0h48" stroke="var(--color-illustration-ink)" strokeWidth="4" strokeLinecap="round" />
    <rect x="48" y="86" width="104" height="168" rx="3" fill="var(--color-illustration-soft)" />
    <path d="M64 106h64m-64 25h51m-51 25h59m-59 25h42" stroke="var(--color-success)" strokeWidth="6" strokeLinecap="round" />
    <rect x="166" y="86" width="108" height="168" rx="3" fill="var(--color-surface)" />
    <rect x="283" y="86" width="108" height="168" rx="3" fill="var(--color-surface)" />
    <rect x="400" y="86" width="112" height="168" rx="3" fill="var(--color-surface)" />
    <path d="M180 100h80v88h-80zm117 0h80v88h-80zm117 0h84v88h-84z" fill="var(--color-illustration-soft)" />
    <circle cx="220" cy="143" r="27" fill="var(--color-illustration-leaf)" /><path d="M321 160v-34l30-13 12 47z" fill="var(--color-primary)" /><circle cx="455" cy="146" r="27" fill="var(--color-illustration-ink)" />
    <path d="M181 207h63m-63 17h48m68-17h63m-63 17h48m68-17h65m-65 17h49" stroke="var(--color-success)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="494" cy="48" r="15" fill="var(--color-primary)" /><path d="M487 44h14l-3 10h-8l-3-10zm-2-3h3" fill="none" stroke="var(--color-illustration-ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function Services() {
  return <svg viewBox="0 0 560 300" role="img" aria-label="Схема многостраничного сайта услуг">
    <rect x="25" y="76" width="182" height="166" rx="5" fill="#d7e8d8" />
    <rect x="43" y="91" width="146" height="112" rx="2" fill="var(--color-surface)" />
    <path d="M43 111h146" stroke="var(--color-illustration-ink)" strokeWidth="2" /><rect x="57" y="126" width="118" height="46" fill="var(--color-secondary)" />
    <path d="M58 185h81m-81 28h98" stroke="var(--color-success)" strokeWidth="5" strokeLinecap="round" />
    <path d="M207 158h61m0-67v134" fill="none" stroke="var(--color-success)" strokeWidth="3" />
    <path d="M268 91h40m-40 67h40m-40 67h40" fill="none" stroke="var(--color-success)" strokeWidth="3" />
    {[55,122,189].map((y, i) => <g key={y}>
      <rect x="309" y={y} width="215" height="60" rx="4" fill={i === 1 ? 'var(--color-secondary)' : 'var(--color-background)'} />
      <rect x="323" y={y + 12} width="39" height="36" rx="2" fill={i === 1 ? 'var(--color-illustration-ink)' : 'var(--color-illustration-soft)'} />
      <path d={`M377 ${y + 21}h120m-120 14h82`} stroke="var(--color-success)" strokeWidth="6" strokeLinecap="round" />
    </g>)}
    <circle cx="268" cy="158" r="7" fill="var(--color-primary)" />
  </svg>
}

export function FormatVisual({ type }) {
  return <div className={styles.visual} data-type={type}>
    {type === 'landing' ? <Landing /> : type === 'shop' ? <Shop /> : <Services />}
  </div>
}

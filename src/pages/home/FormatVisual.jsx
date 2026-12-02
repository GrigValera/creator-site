import { useId } from 'react'
import styles from './FormatVisual.module.css'

function BrowserFrame({ children }) {
  return <g>
    <rect x="18" y="16" width="524" height="268" rx="6" fill="var(--color-surface)" />
    <path d="M18 51H542" stroke="var(--color-border)" strokeWidth="1" />
    <circle cx="36" cy="34" r="3" fill="var(--color-primary)" />
    <circle cx="48" cy="34" r="3" fill="var(--color-secondary)" />
    <circle cx="60" cy="34" r="3" fill="var(--color-border-strong)" />
    <path d="M431 34h83" stroke="var(--color-border-strong)" strokeWidth="2" strokeLinecap="round" />
    {children}
  </g>
}

function Landing() {
  const artId = useId()
  const clipId = useId()
  return <svg viewBox="0 0 560 300" role="img" aria-label="Иллюстрация: первый экран одностраничного сайта">
    <defs>
      <linearGradient id={artId} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="var(--color-illustration-soft)" /><stop offset="1" stopColor="var(--color-secondary-active)" />
      </linearGradient>
      <clipPath id={clipId}><rect x="18" y="51" width="524" height="233" rx="0" /></clipPath>
    </defs>
    <BrowserFrame>
      <g clipPath={`url(#${clipId})`}>
        <rect x="18" y="51" width="524" height="233" fill="var(--color-background)" />
        <rect x="311" y="51" width="231" height="233" fill={`url(#${artId})`} />
        <circle cx="438" cy="163" r="91" fill="var(--color-illustration-paper)" opacity=".55" />
        <circle cx="455" cy="160" r="65" fill="var(--color-illustration-ink)" />
        <path d="M429 225c-26-55-27-93 4-127m0 127c44-27 55-60 51-102m-51 51c-27-25-43-31-66-33" fill="none" stroke="var(--color-secondary)" strokeWidth="8" strokeLinecap="round" />
        <path d="M425 135c-18-26-39-29-54-23 6 26 25 36 54 23Zm22 8c5-30 24-46 46-49 4 24-13 43-46 49Zm8 47c22-22 44-21 61-11-13 25-34 30-61 11Z" fill="var(--color-secondary-active)" />
        <text x="46" y="84" fill="var(--color-success)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="13">ВАШ ПРОЕКТ</text>
        <text x="46" y="139" fill="var(--color-illustration-ink)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="24">Ясное предложение.</text>
        <text x="46" y="171" fill="var(--color-illustration-ink)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="24">Понятный шаг.</text>
        <text x="46" y="204" fill="var(--color-text-muted)" fontFamily="IBM Plex Sans" fontSize="12">Одна страница с формой заявки.</text>
        <rect x="46" y="226" width="116" height="31" rx="2" fill="var(--color-illustration-ink)" />
        <text x="60" y="247" fill="var(--color-illustration-paper)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">Обсудить задачу</text>
      </g>
    </BrowserFrame>
  </svg>
}

function Shop() {
  return <svg viewBox="0 0 560 300" role="img" aria-label="Иллюстрация: каталог товаров и корзина интернет-магазина">
    <BrowserFrame>
      <text x="39" y="82" fill="var(--color-illustration-ink)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="15">КАТАЛОГ</text>
      <text x="414" y="82" fill="var(--color-text-muted)" fontFamily="IBM Plex Sans" fontSize="11">Поиск</text>
      <path d="M458 77h55" stroke="var(--color-border-strong)" strokeWidth="1" />
      <rect x="38" y="99" width="105" height="164" fill="var(--color-surface-muted)" />
      <text x="52" y="123" fill="var(--color-success)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">КАТЕГОРИИ</text>
      <path d="M52 141h75m-75 23h58m-58 23h67m-67 23h53" stroke="var(--color-border-strong)" strokeWidth="4" strokeLinecap="round" />
      {[156,282,408].map((x, index) => <g key={x}>
        <rect x={x} y="99" width="114" height="164" fill="var(--color-background)" stroke="var(--color-border)" />
        <rect x={x + 8} y="107" width="98" height="96" fill={index === 1 ? 'var(--color-illustration-warm-soft)' : 'var(--color-illustration-soft)'} />
        {index === 0 ? <g><circle cx={x + 57} cy="155" r="32" fill="var(--color-success)" /><circle cx={x + 57} cy="155" r="19" fill="var(--color-secondary-active)" /></g>
          : index === 1 ? <g><path d={`M${x + 34} 181V135q23-23 46 0v46Z`} fill="var(--color-illustration-warm)" /><path d={`M${x + 46} 135q11-12 23 0`} fill="none" stroke="var(--color-primary-hover)" strokeWidth="3" /></g>
            : <g><rect x={x + 37} y="129" width="42" height="56" rx="18" fill="var(--color-illustration-ink)" /><path d={`M${x + 44} 147h28`} stroke="var(--color-secondary-active)" strokeWidth="3" /></g>}
        <text x={x + 9} y="221" fill="var(--color-illustration-ink)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">{['Предмет 01', 'Предмет 02', 'Предмет 03'][index]}</text>
        <text x={x + 9} y="241" fill="var(--color-text-muted)" fontFamily="IBM Plex Sans" fontSize="10">Описание · цена</text>
      </g>)}
      <circle cx="508" cy="71" r="13" fill="var(--color-primary)" />
      <path d="M501 68h13l-2 8h-8l-3-8Zm-2-3h2" fill="none" stroke="var(--color-illustration-ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </BrowserFrame>
  </svg>
}

function Services() {
  return <svg viewBox="0 0 560 300" role="img" aria-label="Иллюстрация: несколько связанных страниц сайта услуг">
    <BrowserFrame>
      <g transform="translate(22 28) scale(.92)">
        <rect x="32" y="50" width="274" height="210" fill="var(--color-illustration-soft)" opacity=".75" />
        <rect x="51" y="33" width="274" height="210" fill="var(--color-background)" stroke="var(--color-border)" />
        <path d="M51 64h274" stroke="var(--color-border)" />
        <text x="68" y="53" fill="var(--color-success)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">ГЛАВНАЯ</text>
        <rect x="67" y="81" width="240" height="90" fill="var(--color-success)" />
        <circle cx="257" cy="126" r="34" fill="var(--color-secondary-active)" />
        <path d="M82 103h95m-95 17h129m-129 17h98" stroke="var(--color-illustration-paper)" strokeWidth="6" strokeLinecap="round" />
        <path d="M67 190h138m-138 19h113" stroke="var(--color-border-strong)" strokeWidth="5" strokeLinecap="round" />
        <rect x="274" y="72" width="248" height="194" fill="var(--color-surface)" stroke="var(--color-border-strong)" />
        <path d="M274 102h248" stroke="var(--color-border)" />
        <text x="290" y="92" fill="var(--color-success)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">НАПРАВЛЕНИЯ</text>
        <text x="290" y="132" fill="var(--color-illustration-ink)" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="18">Услуги и детали</text>
        {[149,182,215].map((y, index) => <g key={y}>
          <rect x="290" y={y} width="216" height="29" fill={index === 1 ? 'var(--color-illustration-soft)' : 'var(--color-background)'} />
          <text x="301" y={y + 19} fill="var(--color-success)" fontFamily="IBM Plex Sans" fontSize="11">0{index + 1} / НАПРАВЛЕНИЕ</text>
          <circle cx="488" cy={y + 14} r="3" fill="var(--color-illustration-leaf)" />
        </g>)}
      </g>
    </BrowserFrame>
  </svg>
}

export function FormatVisual({ type }) {
  return <div className={styles.visual} data-type={type}>
    {type === 'landing' ? <Landing /> : type === 'shop' ? <Shop /> : <Services />}
  </div>
}

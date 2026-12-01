import styles from './FormatVisual.module.css'

function BrowserFrame({ children, dark = false }) {
  return <g>
    <rect x="18" y="16" width="524" height="268" rx="6" fill={dark ? '#f4f1e8' : '#ffffff'} />
    <path d="M18 51H542" stroke="#b4c8b9" strokeWidth="1" />
    <circle cx="36" cy="34" r="3" fill="#ffb996" />
    <circle cx="48" cy="34" r="3" fill="#90edbb" />
    <circle cx="60" cy="34" r="3" fill="#a7b9ac" />
    <path d="M431 34h83" stroke="#8aa699" strokeWidth="2" strokeLinecap="round" />
    {children}
  </g>
}

function Landing() {
  return <svg viewBox="0 0 560 300" role="img" aria-label="Иллюстрация: первый экран одностраничного сайта">
    <defs>
      <linearGradient id="landing-art" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#d3e5d3" /><stop offset="1" stopColor="#9ccaaf" />
      </linearGradient>
      <clipPath id="landing-window"><rect x="18" y="51" width="524" height="233" rx="0" /></clipPath>
    </defs>
    <BrowserFrame dark>
      <g clipPath="url(#landing-window)">
        <rect x="18" y="51" width="524" height="233" fill="#f5f3e9" />
        <rect x="311" y="51" width="231" height="233" fill="url(#landing-art)" />
        <circle cx="438" cy="163" r="91" fill="#f4f1e8" opacity=".55" />
        <circle cx="455" cy="160" r="65" fill="#234e3d" />
        <path d="M429 225c-26-55-27-93 4-127m0 127c44-27 55-60 51-102m-51 51c-27-25-43-31-66-33" fill="none" stroke="#a5d9b6" strokeWidth="8" strokeLinecap="round" />
        <path d="M425 135c-18-26-39-29-54-23 6 26 25 36 54 23Zm22 8c5-30 24-46 46-49 4 24-13 43-46 49Zm8 47c22-22 44-21 61-11-13 25-34 30-61 11Z" fill="#8ccc9f" />
        <text x="46" y="84" fill="#225441" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="13">ВАШ ПРОЕКТ</text>
        <text x="46" y="139" fill="#112b23" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="29">Ясное предложение.</text>
        <text x="46" y="171" fill="#112b23" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="29">Понятный шаг.</text>
        <text x="46" y="204" fill="#4b6255" fontFamily="IBM Plex Sans" fontSize="12">Одна страница ведёт от знакомства к обращению.</text>
        <rect x="46" y="226" width="116" height="31" rx="2" fill="#173c30" />
        <text x="60" y="247" fill="#f4f1e8" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">Обсудить задачу</text>
      </g>
    </BrowserFrame>
  </svg>
}

function Shop() {
  return <svg viewBox="0 0 560 300" role="img" aria-label="Иллюстрация: каталог товаров и корзина интернет-магазина">
    <BrowserFrame>
      <text x="39" y="82" fill="#173c30" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="15">КАТАЛОГ</text>
      <text x="414" y="82" fill="#4b6255" fontFamily="IBM Plex Sans" fontSize="11">Поиск</text>
      <path d="M458 77h55" stroke="#a7b9ac" strokeWidth="1" />
      <rect x="38" y="99" width="105" height="164" fill="#edf2eb" />
      <text x="52" y="123" fill="#2b5e47" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">КАТЕГОРИИ</text>
      <path d="M52 141h75m-75 23h58m-58 23h67m-67 23h53" stroke="#8aa699" strokeWidth="4" strokeLinecap="round" />
      {[156,282,408].map((x, index) => <g key={x}>
        <rect x={x} y="99" width="114" height="164" fill="#f7f8f3" stroke="#d1ddd1" />
        <rect x={x + 8} y="107" width="98" height="96" fill={index === 1 ? '#e6ddd0' : '#dce9dd'} />
        {index === 0 ? <g><circle cx={x + 57} cy="155" r="32" fill="#275b44" /><circle cx={x + 57} cy="155" r="19" fill="#9accaa" /></g>
          : index === 1 ? <g><path d={`M${x + 34} 181V135q23-23 46 0v46Z`} fill="#b67756" /><path d={`M${x + 46} 135q11-12 23 0`} fill="none" stroke="#f3dfc7" strokeWidth="3" /></g>
            : <g><rect x={x + 37} y="129" width="42" height="56" rx="18" fill="#234e3d" /><path d={`M${x + 44} 147h28`} stroke="#9accaa" strokeWidth="3" /></g>}
        <text x={x + 9} y="221" fill="#183c30" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">{['Предмет 01', 'Предмет 02', 'Предмет 03'][index]}</text>
        <text x={x + 9} y="241" fill="#4b6255" fontFamily="IBM Plex Sans" fontSize="10">Описание · цена</text>
      </g>)}
      <circle cx="508" cy="71" r="13" fill="#ffb996" />
      <path d="M501 68h13l-2 8h-8l-3-8Zm-2-3h2" fill="none" stroke="#173c30" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </BrowserFrame>
  </svg>
}

function Services() {
  return <svg viewBox="0 0 560 300" role="img" aria-label="Иллюстрация: несколько связанных страниц сайта услуг">
    <rect x="32" y="50" width="274" height="210" fill="#c5dfcb" opacity=".75" />
    <rect x="51" y="33" width="274" height="210" fill="#f5f3e9" stroke="#b8d2bf" />
    <path d="M51 64h274" stroke="#b8d2bf" />
    <text x="68" y="53" fill="#214e3a" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">ГЛАВНАЯ</text>
    <rect x="67" y="81" width="240" height="90" fill="#225441" />
    <circle cx="257" cy="126" r="34" fill="#8ccc9f" />
    <path d="M82 103h95m-95 17h129m-129 17h98" stroke="#f4f1e8" strokeWidth="6" strokeLinecap="round" />
    <path d="M67 190h138m-138 19h113" stroke="#8aa699" strokeWidth="5" strokeLinecap="round" />
    <rect x="274" y="72" width="248" height="194" fill="#fff" stroke="#9ebba7" />
    <path d="M274 102h248" stroke="#b8d2bf" />
    <text x="290" y="92" fill="#214e3a" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="11">НАПРАВЛЕНИЯ</text>
    <text x="290" y="132" fill="#173c30" fontFamily="IBM Plex Sans" fontWeight="700" fontSize="18">Услуги и детали</text>
    {[149,182,215].map((y, index) => <g key={y}>
      <rect x="290" y={y} width="216" height="29" fill={index === 1 ? '#d5e8d9' : '#f0f4ef'} />
      <text x="301" y={y + 19} fill="#225441" fontFamily="IBM Plex Sans" fontSize="11">0{index + 1} / НАПРАВЛЕНИЕ</text>
      <circle cx="488" cy={y + 14} r="3" fill="#3d8060" />
    </g>)}
  </svg>
}

export function FormatVisual({ type }) {
  return <div className={styles.visual} data-type={type}>
    {type === 'landing' ? <Landing /> : type === 'shop' ? <Shop /> : <Services />}
  </div>
}

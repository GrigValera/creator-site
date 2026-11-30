import { useRef, useState } from 'react'
import { Action } from '../../shared/ui/Action'
import layout from '../../shared/layout/Section.module.css'
import styles from './SiteChrome.module.css'

const navigation = [['tasks', 'Решения'], ['services', 'Услуги'], ['work', 'Работы'], ['contact', 'Контакты']]
const mobileMore = [['services', 'Услуги'], ['work', 'Работы'], ['process', 'Как работаем'], ['contact', 'Контакты']]

function Brand({ animated = false }) {
  return <a href="#top" className={`${styles.brand} ${animated ? styles.brandAnimated : ''}`} aria-label="CREATOR, на главную">
    <svg className={styles.brandMark} viewBox="0 0 44 44" width="40" height="40" aria-hidden="true" focusable="false">
      <path className={styles.bolt} d="M33 8H16a8 8 0 0 0-8 8v12a8 8 0 0 0 8 8h17M33 8v5M33 31v5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="22" r="2.4" fill="currentColor" />
    </svg><span>CREATOR</span>
  </a>
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  return <>
  <header className={styles.header}>
    <div className={layout.bound + ' ' + styles.bar}>
      <Brand animated />
      <button ref={menuButton} type="button" aria-expanded={open} aria-controls="main-nav" className={styles.menu}
        onClick={() => setOpen(current => !current)} aria-label={open ? 'Закрыть меню' : 'Открыть меню'}>
        <span className={styles.menuGlyph} data-open={open} aria-hidden="true"><i /><i /><i /></span>
      </button>
      <nav id="main-nav" aria-label="Основная навигация" className={styles.nav} data-open={open}
        onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus() } }}>
        <span className={styles.desktopLinks}>{navigation.map(([id, title]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{title}</a>)}</span>
        <span className={styles.mobileLinks}>{mobileMore.map(([id, title]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{title}</a>)}</span>
      </nav>
      <Action className={styles.headerCta} href="#estimate" variant="outline">Собрать проект</Action>
    </div>
  </header>
    <nav className={styles.mobileDock} aria-label="Быстрые действия">
      <a href="#tasks">Решения</a>
      <a href="#estimate">Подбор</a>
      <a href="#contact">Связаться</a>
    </nav>
  </>
}

export function SkipLink() {
  return <a className={layout.visuallyHidden + ' ' + styles.skip} href="#main">К содержанию</a>
}

export function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={layout.bound}><Brand /><span>Сайты и веб-приложения под вашу задачу</span></div>
  </footer>
}

import check from '../../assets/icons/check.svg'
import close from '../../assets/icons/close.svg'
import menu from '../../assets/icons/menu.svg'
import plus from '../../assets/icons/plus.svg'
import styles from './Icon.module.css'

const icons = { check, close, menu, plus }

export function Icon({ name, size = 24 }) {
  const source = icons[name]
  if (!source) return null
  return <span aria-hidden="true" className={styles.icon}
    style={{ '--icon-url': `url("${source}")`, width: size, height: size }} />
}

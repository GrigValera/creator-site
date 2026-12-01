import { RouteSymbol } from '../pages/home/RouteSymbol'
import { createRoot } from 'react-dom/client'
import { Action } from '../shared/ui/Action'
import { Icon } from '../shared/ui/Icon'
import { TextField } from '../shared/ui/TextField'
import { FormatVisual } from '../pages/home/FormatVisual'
import '../styles/global.css'
import styles from './styleguide.module.css'

const colors = [
  ['Основное действие', '--color-primary'], ['Вторичное действие', '--color-secondary'],
  ['Фон', '--color-background'], ['Поверхность', '--color-surface'],
  ['Тёмный фон', '--color-background-dark'], ['Тёмная поверхность', '--color-surface-dark'],
  ['Основной текст', '--color-text-primary'], ['Приглушённый текст', '--color-text-muted'],
  ['Граница', '--color-border'], ['Ошибка', '--color-danger'], ['Успех', '--color-success'],
  ['Графика: чернила', '--color-illustration-ink'], ['Графика: лист', '--color-illustration-leaf'],
  ['Графика: мягкая заливка', '--color-illustration-soft'],
]
const icons = ['menu', 'close', 'plus', 'check']
const stageSigns = [
  ['Задача', 'task', 'Запрос', 'Отправлен'],
  ['Решение', 'solution', 'Готово к работе', 'Обрабатываем'],
  ['Запуск', 'launch', 'На площадке', 'Взлёт'],
]
const type = [
  ['h1', 'Главный заголовок', '--font-size-h1'], ['h2', 'Заголовок раздела', '--font-size-h2'],
  ['h3', 'Заголовок карточки', '--font-size-h3'], ['h4', 'Подзаголовок', '--font-size-h4'],
  ['body', 'Основной текст для чтения', '--font-size-body'],
  ['small', 'Второстепенный текст', '--font-size-small'], ['caption', 'Короткая подпись', '--font-size-caption'],
]

function Title({ number, title, description }) {
  return <div className={styles.title}><span>{number}</span><div><h2>{title}</h2><p>{description}</p></div></div>
}

function Styleguide() {
  return <main className={styles.page}>
    <header className={styles.header}>
      <div><p className={styles.kicker}>CREATOR / ДИЗАЙН-СИСТЕМА · ВЕРСИЯ ДЛЯ РЕВЬЮ</p><h1>Один язык<br />для всего сайта.</h1>
        <p>Основа взята из выбранного прототипа. Здесь зафиксированы роли цветов, размеры, пиктограммы и состояния элементов. Это рабочая система; знак бренда и сюжетные иллюстрации остаются на отдельном визуальном ревью.</p></div>
      <a href="./index.html">Открыть сайт ↗</a>
    </header>

    <section>
      <Title number="01" title="Принципы" description="Правила, которыми проверяем новые элементы и страницы." />
      <ol className={styles.principles}>
        <li>Ясный заголовок и один главный сценарий в каждом блоке.</li>
        <li>Контраст, выравнивание и размер текста важнее декоративных эффектов.</li>
        <li>Персиковый обозначает основное действие; мятный — отклик и состояние.</li>
        <li>Движение объясняет процесс; мобильная схема остаётся статичной.</li>
      </ol>
    </section>

    <section>
      <Title number="02" title="Цветовые роли" description="Цвет называется по назначению. Состояния hover, active и disabled заданы рядом в tokens.css." />
      <div className={styles.swatches}>{colors.map(([label, token]) => <div key={token} className={styles.swatch}><span style={{ background: `var(${token})` }} /><strong>{label}</strong><code>{token}</code></div>)}</div>
    </section>

    <section>
      <Title number="03" title="Типографика и ритм" description="Manrope для заголовка первого экрана, IBM Plex Sans для основного текста и остальных заголовков, Unbounded для фирменного слова." />
      <p style={{ fontFamily: 'var(--font-hero-display)', fontWeight: 700, fontSize: 'var(--font-size-h3)' }}>Сайты и сервисы</p>
      <a href={new URL('../assets/fonts/Manrope-OFL.txt', import.meta.url).href}>Лицензия Manrope</a>
      <div className={styles.typeGrid}>{type.map(([name, sample, token]) => <div key={name}><code>{name} · {token}</code><p className={name.startsWith('h') ? styles.display : ''} style={{ fontSize: `var(${token})` }}>{sample}</p></div>)}</div>
      <div className={styles.spaceRow}>{['2xs','xs','s','m','l','xl','2xl','3xl','4xl'].map(name => <div key={name}><span style={{ width: `var(--space-${name})` }} /><code>{name}</code></div>)}</div>
    </section>

    <section>
      <Title number="04" title="Действия и состояния" description="Основное, вторичное и контурное действия. Наведите курсор, нажмите Tab, попробуйте недоступное состояние." />
      <div className={styles.darkPanel}><div className={styles.controls}>
        <Action>Основное действие</Action><Action variant="secondary">Вторичное</Action><Action variant="ghost">Контурное</Action>
        <Action disabled>Недоступно</Action><Action loading>Загрузка</Action>
      </div></div>
      <p className={styles.usage}>Основное действие — одно в ближайшей группе. Вторичное — параллельный путь. Контурное — спокойная навигация. Для текстовой ссылки используйте обычный &lt;a&gt; с видимым подчёркиванием.</p>
    </section>

    <section>
      <Title number="05" title="Поля и выбор" description="Поля сохраняют единый размер, границу и видимый фокус; ошибка связана с текстом через aria-describedby." />
      <div className={styles.formGrid}>
        <label>Обычное поле<TextField placeholder="Как с вами связаться?" /></label>
        <label>Ошибка<TextField invalid aria-describedby="guide-error" defaultValue="неверный адрес" /><small id="guide-error">Проверьте адрес</small></label>
        <label>Недоступное поле<TextField disabled placeholder="Недоступно" /></label>
        <label>Сообщение<TextField as="textarea" rows={3} placeholder="Опишите задачу" /></label>
        <label className={styles.choice}><input type="checkbox" defaultChecked /> Сохранить выбор</label>
        <label className={styles.choice}><input type="radio" name="guide-radio" defaultChecked /> Вариант решения</label>
      </div>
    </section>

    <section>
      <Title number="06" title="Карточки, подписи и пиктограммы" description="Карточка группирует одну задачу и одно действие. Интерфейсные SVG используют сетку 24 × 24 и обводку 1,8 px." />
      <div className={styles.cardGrid}><article className={styles.card}><span className={styles.badge}>ФОРМАТ 01</span><h3>Продающий лендинг</h3><p>Короткое предложение и понятный переход к заявке.</p><a href="./index.html#solutions">Посмотреть состав ↗</a></article>
      <article className={styles.card}><span className={styles.badge}>ПРОЦЕСС 02</span><h3>Веб-приложение</h3><p>Сценарии работы, данные и удобный интерфейс.</p><a href="./index.html#services">Узнать об услуге ↗</a></article></div>
      <div className={styles.icons}>{icons.map(name => <div key={name}><Icon name={name} /><code>{name}.svg</code></div>)}</div>
      <p className={styles.usage}>Сюжетные знаки маршрута — отдельный набор. Не смешиваем их с интерфейсными пиктограммами и не заменяем случайными символами.</p>
    </section>

    <section>
      <Title number="07" title="Движение" description="150 мс — отклик на наведение и фокус, 300 мс — переход состояния. Маршрут на первом экране работает только на широком экране." />
      <div className={styles.motion}><span /><p>Движение направлено к результату. При prefers-reduced-motion переходы отключаются; на узком экране показываются три статичных шага.</p></div>
    </section>
    <section>
      <Title number="08" title="Знаки маршрута" description="Спокойная и активная грани показаны рядом без движения и свечения. На главной две сцепленные шестерёнки собираются из одного элемента набора." />
      <div className={styles.stageSigns}>{stageSigns.map(([name, kind, idle, active]) => <article key={name}><h3>{name}</h3><div><span><svg viewBox="0 0 24 24" aria-hidden="true"><RouteSymbol kind={kind} /></svg><small>{idle}</small></span><span><svg viewBox="0 0 24 24" aria-hidden="true"><RouteSymbol kind={kind} active /></svg><small>{active}</small></span></div></article>)}</div>
      <p className={styles.usage}>Знак запуска показывает площадку в ожидании и ракету после прибытия. Это предметный вариант для ревью, а не утверждённый фирменный знак.</p>
    </section>
    <section>
      <Title number="09" title="Графика форматов" description="Три самостоятельные схемы показывают различие одностраничного сайта, каталога и сайта услуг. Это иллюстрации формата, а не примеры завершённых работ." />
      <div className={styles.visuals}>
        <div><FormatVisual type="landing" /><strong>Одна страница и одно действие</strong></div>
        <div><FormatVisual type="shop" /><strong>Каталог и заказ</strong></div>
        <div><FormatVisual type="services" /><strong>Страницы направлений</strong></div>
      </div>
    </section>
    <footer className={styles.footer}>Источник переменных — <code>src/styles/tokens.css</code>. Правила и инвентарь прототипа хранятся в локальной документации проекта.</footer>
  </main>
}

createRoot(document.getElementById('root')).render(<Styleguide />)

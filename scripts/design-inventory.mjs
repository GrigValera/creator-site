import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../src/', import.meta.url))
const output = fileURLToPath(new URL('../docs-local/DESIGN_INVENTORY.md', import.meta.url))
const files = []

async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) await visit(path)
    else if (/\.(css|svg)$/.test(entry.name)) files.push(path)
  }
}

await visit(root)

const groups = new Map([
  ['Цвета CSS и SVG', /#[\da-fA-F]{3,8}\b/g],
  ['Размеры шрифта', /font-size\s*:\s*([^;}]+)/g],
  ['Межстрочные интервалы', /line-height\s*:\s*([^;}]+)/g],
  ['Насыщенность', /font-weight\s*:\s*([^;}]+)/g],
  ['Отступы', /(?:padding|margin|gap)(?:-[\w-]+)?\s*:\s*([^;}]+)/g],
  ['Радиусы', /border-radius\s*:\s*([^;}]+)/g],
  ['Тени', /box-shadow\s*:\s*([^;}]+)/g],
  ['Переходы', /transition\s*:\s*([^;}]+)/g],
])
const results = new Map([...groups.keys()].map(name => [name, new Map()]))

for (const file of files) {
  const source = await readFile(file, 'utf8')
  const shortPath = relative(root, file).replaceAll('\\', '/')
  for (const [name, expression] of groups) {
    for (const match of source.matchAll(expression)) {
      const value = (match[1] ?? match[0]).trim().toLowerCase()
      const item = results.get(name).get(value) ?? new Set()
      item.add(shortPath)
      results.get(name).set(value, item)
    }
  }
}

const lines = [
  '# CREATOR — инвентарь визуальных значений',
  '',
  'Автоматический снимок исходников `src/` до нормализации. Команда обновления: `npm run design:inventory`. Список показывает объявленные литералы, а не вычисленные стили браузера; `clamp()` сохранён как целое значение.',
  '',
  'Страница приложения одна (`HomePage`); самостоятельные состояния — первый экран, решения, форматы, услуги, конфигуратор, работы, FAQ, форма, мобильное меню.',
]

for (const [name, values] of results) {
  lines.push('', `## ${name} — ${values.size}`, '', '| Значение | Файлы |', '| --- | --- |')
  for (const [value, paths] of [...values].sort(([a], [b]) => a.localeCompare(b))) {
    lines.push(`| \`${value.replaceAll('|', '\\|')}\` | ${[...paths].sort().map(path => `\`${path}\``).join(', ')} |`)
  }
}

lines.push('', '## Типы элементов', '', '| Тип | Текущая реализация |', '| --- | --- |',
  '| Действия | `Action`, отдельные кнопки конфигуратора и формы, ссылки первого экрана |',
  '| Поля | `InquiryForm`, `EstimateDetailsForm`, `EstimateChoices` |',
  '| Карточки | `TaskPaths`, `Offers`, конфигуратор, блок работ |',
  '| Заголовки | `SectionIntro`, `SplitSection`, локальные заголовки карточек |',
  '| Иконки | `Icon.jsx` (интерфейсные), `assets/hero/*.svg` (сюжетные знаки) |', '')

await writeFile(output, lines.join('\n'), 'utf8')
console.log(`Wrote ${output}; ${results.get('Цвета CSS и SVG').size} colors, ${results.get('Размеры шрифта').size} font sizes`)

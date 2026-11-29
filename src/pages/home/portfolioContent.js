import gestia from '../../assets/gestia-screen.jpg'
import shop from '../../assets/shop-screen.jpg'

export const landingExample = {
  id: 'gestia',
  name: 'Гестия',
  type: 'Лендинг услуг',
  image: gestia,
  task: 'Пример лендинга с выразительным первым экраном, ясной подачей услуг и переходом к обращению.',
  preview: { url: 'https://grigvalera.github.io/gestia-cleaning/', label: 'Посмотреть проект' },
}

export const shopExample = {
  id: 'mymyshop',
  name: 'MyMyShop',
  type: 'Интернет-магазин',
  image: shop,
  task: 'Пример магазина с каталогом, карточками товаров и корзиной.',
  preview: { url: 'https://grigvalera.github.io/MyMyShop/', label: 'Посмотреть проект' },
}

export const works = [landingExample, shopExample]

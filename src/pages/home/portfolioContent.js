import gestia from '../../assets/gestia-screen.jpg'
import shop from '../../assets/shop-screen.jpg'

export const landingExample = {
  id: 'gestia',
  name: 'Гестия',
  type: 'Лендинг услуг',
  image: gestia,
  task: 'Помочь посетителю выбрать уборку и перейти к обращению.',
  scenario: 'Выберите услугу — она подставится в форму заявки.',
  preview: { url: 'https://grigvalera.github.io/gestia-cleaning/', label: 'Посмотреть проект' },
}

export const shopExample = {
  id: 'mymyshop',
  name: 'MyMyShop',
  type: 'Интернет-магазин',
  image: shop,
  task: 'Показать товары и довести покупателя от каталога до корзины.',
  scenario: 'Откройте каталог, карточку товара и корзину.',
  preview: { url: 'https://grigvalera.github.io/MyMyShop/', label: 'Посмотреть проект' },
}

export const works = [landingExample, shopExample]

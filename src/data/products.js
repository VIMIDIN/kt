// База данных товаров магазина
export const products = [
  {
    id: 1,
    name: 'Домашняя форма Реал Мадрид 2024/25',
    price: 8999,
    category: 'Формы',
    description: 'Официальная домашняя форма сезона 2024/25. Изготовлена из высококачественных материалов с технологией отвода влаги. Включает футболку, шорты и гетры.',
    details: 'Форма изготовлена из 100% переработанного полиэстера. Технология Dri-FIT обеспечивает комфорт во время игры. Логотип клуба и спонсора вышиты. Размеры: XS, S, M, L, XL, XXL.',
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
    ],
    inStock: true,
    stock: 25
  },
  {
    id: 2,
    name: 'Гостовая форма Реал Мадрид 2024/25',
    price: 8999,
    category: 'Формы',
    description: 'Официальная гостевая форма сезона 2024/25. Стильный фиолетовый дизайн с золотыми акцентами.',
    details: 'Гостовая форма с уникальным дизайном. Материал: 100% полиэстер с технологией отвода влаги. Размеры: XS, S, M, L, XL, XXL.',
    images: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
    ],
    inStock: true,
    stock: 18
  },
  {
    id: 3,
    name: 'Футбольный мяч Реал Мадрид',
    price: 3499,
    category: 'Аксессуары',
    description: 'Официальный футбольный мяч с логотипом Реал Мадрид. Размер 5, подходит для игры на поле.',
    details: 'Мяч изготовлен из высококачественной синтетической кожи. Внутренняя камера из бутила обеспечивает отличное сцепление с поверхностью. Размер: 5 (стандартный).',
    images: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
    ],
    inStock: true,
    stock: 42
  },
  {
    id: 4,
    name: 'Кепка Реал Мадрид',
    price: 1999,
    category: 'Аксессуары',
    description: 'Стильная кепка с вышитым логотипом клуба. Регулируемый размер.',
    details: 'Кепка из 100% хлопка. Вышитый логотип Реал Мадрид. Регулируемый ремешок сзади. Один размер подходит всем.',
    images: [
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
    ],
    inStock: true,
    stock: 30
  },
  {
    id: 5,
    name: 'Шарф Реал Мадрид',
    price: 1499,
    category: 'Аксессуары',
    description: 'Теплый шарф с логотипом клуба. Идеален для поддержки команды на стадионе.',
    details: 'Шарф из мягкого акрила. Длина 150 см, ширина 30 см. С логотипом и названием клуба с обеих сторон.',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400'
    ],
    inStock: true,
    stock: 50
  },
  {
    id: 6,
    name: 'Рюкзак Реал Мадрид',
    price: 4999,
    category: 'Аксессуары',
    description: 'Спортивный рюкзак с логотипом клуба. Вместительный и удобный.',
    details: 'Рюкзак объемом 30 литров. Водонепроницаемый материал. Внешний карман для мелочей. Удобные лямки с мягкой подкладкой.',
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
    ],
    inStock: true,
    stock: 15
  },
  {
    id: 7,
    name: 'Бутсы Реал Мадрид',
    price: 12999,
    category: 'Обувь',
    description: 'Профессиональные бутсы с логотипом клуба. Для игры на натуральном газоне.',
    details: 'Бутсы из натуральной кожи. Шипы для игры на траве. Технология амортизации в области пятки. Размеры: 38-46.',
    images: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
    ],
    inStock: true,
    stock: 12
  },
  {
    id: 8,
    name: 'Тренировочная форма',
    price: 5999,
    category: 'Формы',
    description: 'Тренировочная форма для занятий спортом. Комфортная и стильная.',
    details: 'Комплект из футболки и штанов. Материал с технологией отвода влаги. Размеры: XS, S, M, L, XL, XXL.',
    images: [
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
    ],
    inStock: true,
    stock: 20
  }
];

// Функция для получения товара по ID
export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

// Функция для получения товаров по категории
export const getProductsByCategory = (category) => {
  if (!category) return products;
  return products.filter(product => product.category === category);
};


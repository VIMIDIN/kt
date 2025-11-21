// Страница каталога товаров
import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Catalog.css';

const Catalog = () => {
  // Состояние для фильтрации по категориям
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Получаем уникальные категории из товаров
  const categories = ['all', ...new Set(products.map(product => product.category))];
  
  // Фильтруем товары по выбранной категории
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="catalog-page">
      <div className="catalog-container">
        {/* Заголовок страницы */}
        <div className="catalog-header">
          <h1 className="catalog-title">Каталог товаров</h1>
          <p className="catalog-subtitle">
            Официальная продукция Реал Мадрид
          </p>
        </div>

        {/* Фильтры по категориям */}
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-filter ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'Все товары' : category}
            </button>
          ))}
        </div>

        {/* Информация о количестве товаров */}
        <div className="products-count">
          Найдено товаров: <strong>{filteredProducts.length}</strong>
        </div>

        {/* Сетка товаров */}
        {filteredProducts.length > 0 ? (
          <div className="catalog-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <p>Товары в данной категории не найдены</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;


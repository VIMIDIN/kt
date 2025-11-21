// Компонент карточки товара для каталога
import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      {/* Изображение товара */}
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image-container">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="product-image"
            onError={(e) => {
              // Если изображение не загрузилось, показываем заглушку
              e.target.src = 'https://via.placeholder.com/300x300?text=Real+Madrid';
            }}
          />
          {/* Бейдж наличия товара */}
          {product.inStock ? (
            <span className="stock-badge in-stock">В наличии</span>
          ) : (
            <span className="stock-badge out-of-stock">Нет в наличии</span>
          )}
        </div>
      </Link>

      {/* Информация о товаре */}
      <div className="product-info">
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        
        {/* Цена и кнопка */}
        <div className="product-footer">
          <span className="product-price">{product.price.toLocaleString('ru-RU')} ₽</span>
          <Link to={`/product/${product.id}`}>
            <button className="view-product-btn">Подробнее</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;


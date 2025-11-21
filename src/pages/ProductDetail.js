// Страница детальной информации о товаре
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../data/products';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  
  // Получаем товар по ID
  const product = getProductById(id);
  
  // Состояние для выбранного изображения
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Состояние для уведомления о добавлении в корзину
  const [addedToCart, setAddedToCart] = useState(false);

  // Если товар не найден, показываем сообщение
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Товар не найден</h2>
        <button onClick={() => navigate('/catalog')} className="back-button">
          Вернуться в каталог
        </button>
      </div>
    );
  }

  // Обработчик добавления в корзину
  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    addToCart(product);
    setAddedToCart(true);
    
    // Убираем уведомление через 3 секунды
    setTimeout(() => {
      setAddedToCart(false);
    }, 3000);
  };

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        {/* Кнопка назад */}
        <button onClick={() => navigate(-1)} className="back-button">
          ← Назад
        </button>

        <div className="product-detail-content">
          {/* Левая часть - изображения */}
          <div className="product-images">
            {/* Большое изображение */}
            <div className="main-image-container">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="main-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/600x600?text=Real+Madrid';
                }}
              />
              {/* Бейдж наличия */}
              {product.inStock ? (
                <span className="stock-badge in-stock">В наличии</span>
              ) : (
                <span className="stock-badge out-of-stock">Нет в наличии</span>
              )}
            </div>

            {/* Маленькие изображения */}
            <div className="thumbnail-images">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} - вид ${index + 1}`}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/150x150?text=Real+Madrid';
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Правая часть - информация о товаре */}
          <div className="product-info-detail">
            <h1 className="product-title">{product.name}</h1>
            <p className="product-category-detail">{product.category}</p>
            
            {/* Цена */}
            <div className="product-price-detail">
              <span className="price">{product.price.toLocaleString('ru-RU')} ₽</span>
            </div>

            {/* Описание */}
            <div className="product-description-detail">
              <h3>Описание</h3>
              <p>{product.description}</p>
            </div>

            {/* Подробная информация */}
            <div className="product-details">
              <h3>Подробная информация</h3>
              <p>{product.details}</p>
            </div>

            {/* Наличие на складе */}
            <div className="product-stock">
              <p>
                <strong>Наличие:</strong> {product.inStock ? `В наличии (${product.stock} шт.)` : 'Нет в наличии'}
              </p>
            </div>

            {/* Кнопка добавления в корзину */}
            <div className="product-actions">
              {product.inStock ? (
                <>
                  <button 
                    onClick={handleAddToCart}
                    className="add-to-cart-btn"
                    disabled={addedToCart}
                  >
                    {addedToCart ? '✓ Добавлено в корзину' : 'Добавить в корзину'}
                  </button>
                  {addedToCart && (
                    <p className="cart-notification">
                      Товар добавлен в корзину! 
                      <button onClick={() => navigate('/cart')} className="go-to-cart-link">
                        Перейти в корзину
                      </button>
                    </p>
                  )}
                </>
              ) : (
                <button className="add-to-cart-btn" disabled>
                  Товар недоступен
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;


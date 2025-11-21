// Страница корзины покупок
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();

  // Если корзина пуста
  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <h1 className="cart-title">Корзина</h1>
          <div className="empty-cart">
            <p className="empty-cart-text">Ваша корзина пуста</p>
            <button onClick={() => navigate('/catalog')} className="continue-shopping-btn">
              Продолжить покупки
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Обработчик оформления заказа
  const handleCheckout = () => {
    alert('Спасибо за заказ! В реальном приложении здесь будет форма оформления заказа.');
    clearCart();
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">Корзина</h1>

        {/* Список товаров в корзине */}
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              {/* Изображение товара */}
              <div className="cart-item-image">
                <img 
                  src={item.images[0]} 
                  alt={item.name}
                  onClick={() => navigate(`/product/${item.id}`)}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/150x150?text=Real+Madrid';
                  }}
                />
              </div>

              {/* Информация о товаре */}
              <div className="cart-item-info">
                <h3 
                  className="cart-item-name"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  {item.name}
                </h3>
                <p className="cart-item-category">{item.category}</p>
                <p className="cart-item-price">
                  {item.price.toLocaleString('ru-RU')} ₽ за шт.
                </p>
              </div>

              {/* Управление количеством */}
              <div className="cart-item-quantity">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  −
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>

              {/* Общая стоимость товара */}
              <div className="cart-item-total">
                <p className="item-total-price">
                  {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                </p>
              </div>

              {/* Кнопка удаления */}
              <button 
                onClick={() => removeFromCart(item.id)}
                className="remove-item-btn"
                title="Удалить из корзины"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* Итоговая информация и действия */}
        <div className="cart-summary">
          <div className="summary-content">
            <div className="summary-row">
              <span>Товаров в корзине:</span>
              <strong>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} шт.</strong>
            </div>
            <div className="summary-row total">
              <span>Итого:</span>
              <strong className="total-price">
                {totalPrice.toLocaleString('ru-RU')} ₽
              </strong>
            </div>
          </div>

          <div className="cart-actions">
            <button onClick={clearCart} className="clear-cart-btn">
              Очистить корзину
            </button>
            <button onClick={() => navigate('/catalog')} className="continue-shopping-btn">
              Продолжить покупки
            </button>
            <button onClick={handleCheckout} className="checkout-btn">
              Оформить заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;


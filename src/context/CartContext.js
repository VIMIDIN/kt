// Контекст для управления корзиной покупок
import React, { createContext, useState, useContext, useEffect } from 'react';

// Создаем контекст корзины
const CartContext = createContext();

// Хук для использования контекста корзины
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
};

// Провайдер контекста корзины
export const CartProvider = ({ children }) => {
  // Состояние корзины (массив товаров с количеством)
  const [cartItems, setCartItems] = useState([]);

  // При загрузке приложения загружаем корзину из localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Сохраняем корзину в localStorage при изменении
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Функция добавления товара в корзину
  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      // Проверяем, есть ли уже этот товар в корзине
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Если товар уже есть, увеличиваем количество
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Если товара нет, добавляем новый
        return [...prevItems, { ...product, quantity }];
      }
    });
  };

  // Функция удаления товара из корзины
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // Функция изменения количества товара
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Функция очистки корзины
  const clearCart = () => {
    setCartItems([]);
  };

  // Вычисляем общую стоимость корзины
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Вычисляем общее количество товаров
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Значение контекста
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
    totalItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};


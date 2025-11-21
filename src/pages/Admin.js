// Страница админ-панели
import React, { useState } from 'react';
import { products } from '../data/products';
import './Admin.css';

const Admin = () => {
  // Состояние для управления товарами (в реальном приложении это было бы на сервере)
  const [adminProducts, setAdminProducts] = useState(products);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Статистика магазина
  const stats = {
    totalProducts: adminProducts.length,
    inStock: adminProducts.filter(p => p.inStock).length,
    outOfStock: adminProducts.filter(p => !p.inStock).length,
    totalValue: adminProducts.reduce((sum, p) => sum + (p.price * p.stock), 0)
  };

  // Обработчик изменения наличия товара
  const toggleStock = (productId) => {
    setAdminProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === productId
          ? { ...product, inStock: !product.inStock }
          : product
      )
    );
  };

  // Обработчик изменения количества на складе
  const updateStock = (productId, newStock) => {
    setAdminProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === productId
          ? { ...product, stock: parseInt(newStock) || 0, inStock: parseInt(newStock) > 0 }
          : product
      )
    );
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h1 className="admin-title">Админ-панель</h1>
        <p className="admin-subtitle">Управление магазином Real Madrid Shop</p>

        {/* Статистика */}
        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalProducts}</div>
              <div className="stat-label">Всего товаров</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">{stats.inStock}</div>
              <div className="stat-label">В наличии</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">❌</div>
            <div className="stat-content">
              <div className="stat-value">{stats.outOfStock}</div>
              <div className="stat-label">Нет в наличии</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <div className="stat-value">
                {stats.totalValue.toLocaleString('ru-RU')} ₽
              </div>
              <div className="stat-label">Общая стоимость</div>
            </div>
          </div>
        </div>

        {/* Список товаров */}
        <div className="admin-products">
          <div className="admin-section-header">
            <h2>Управление товарами</h2>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="add-product-btn"
            >
              {showAddForm ? 'Отмена' : '+ Добавить товар'}
            </button>
          </div>

          {/* Таблица товаров */}
          <div className="products-table">
            <div className="table-header">
              <div className="table-col image-col">Изображение</div>
              <div className="table-col name-col">Название</div>
              <div className="table-col price-col">Цена</div>
              <div className="table-col stock-col">На складе</div>
              <div className="table-col status-col">Статус</div>
              <div className="table-col actions-col">Действия</div>
            </div>

            {adminProducts.map(product => (
              <div key={product.id} className="table-row">
                <div className="table-col image-col">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="product-thumb"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/60x60?text=Real+Madrid';
                    }}
                  />
                </div>
                <div className="table-col name-col">
                  <strong>{product.name}</strong>
                  <span className="product-category">{product.category}</span>
                </div>
                <div className="table-col price-col">
                  {product.price.toLocaleString('ru-RU')} ₽
                </div>
                <div className="table-col stock-col">
                  <input
                    type="number"
                    value={product.stock}
                    onChange={(e) => updateStock(product.id, e.target.value)}
                    className="stock-input"
                    min="0"
                  />
                </div>
                <div className="table-col status-col">
                  <span className={`status-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                    {product.inStock ? 'В наличии' : 'Нет в наличии'}
                  </span>
                </div>
                <div className="table-col actions-col">
                  <button
                    onClick={() => toggleStock(product.id)}
                    className={`toggle-stock-btn ${product.inStock ? 'disable' : 'enable'}`}
                  >
                    {product.inStock ? 'Снять с продажи' : 'Вернуть в продажу'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Информационное сообщение */}
        <div className="admin-info">
          <p>
            <strong>Примечание:</strong> В реальном приложении изменения сохранялись бы 
            на сервере. Здесь изменения сохраняются только в памяти браузера.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Admin;


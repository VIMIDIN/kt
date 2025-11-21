// Главная страница сайта
import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  // Получаем первые 4 товара для отображения на главной
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home">
      {/* Героический баннер */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Добро пожаловать в Real Madrid Shop</h1>
          <p className="hero-subtitle">
            Официальный магазин легендарного футбольного клуба
          </p>
          <p className="hero-description">
            Приобретите официальную форму, аксессуары и товары с символикой 
            самого титулованного клуба в истории футбола
          </p>
          <Link to="/catalog">
            <button className="hero-button">Перейти в каталог</button>
          </Link>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Раздел о клубе */}
      <section className="about-section">
        <div className="container">
          <h2 className="section-title">О клубе</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Реал Мадрид — один из самых успешных и титулованных футбольных 
                клубов в мире. Основанный в 1902 году, клуб завоевал множество 
                национальных и международных трофеев.
              </p>
              <p>
                В нашем магазине вы найдете официальную форму, аксессуары и 
                товары с символикой клуба. Все товары являются официальной 
                продукцией и имеют сертификаты качества.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">14</div>
                <div className="stat-label">Кубков Лиги Чемпионов</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">35</div>
                <div className="stat-label">Титулов Ла Лиги</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">120+</div>
                <div className="stat-label">Лет истории</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Популярные товары */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Популярные товары</h2>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="view-all-container">
            <Link to="/catalog">
              <button className="view-all-button">Посмотреть все товары</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title">Почему выбирают нас</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">✓</div>
              <h3>Официальная продукция</h3>
              <p>Все товары являются официальной продукцией клуба</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🚚</div>
              <h3>Быстрая доставка</h3>
              <p>Доставка по всей России в кратчайшие сроки</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">💳</div>
              <h3>Безопасная оплата</h3>
              <p>Различные способы оплаты, защита данных</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🎁</div>
              <h3>Гарантия качества</h3>
              <p>Гарантия на все товары, возврат в течение 14 дней</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


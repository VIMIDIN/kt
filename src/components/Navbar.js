// Компонент навигационной панели
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import logo from '../../лого.png';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // Обработчик выхода из системы
  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  // Переключение мобильного меню
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Логотип */}
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Real Madrid Logo" className="logo-img" />
          <span className="logo-text">Real Madrid Shop</span>
        </Link>

        {/* Мобильная кнопка меню */}
        <button 
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Навигационные ссылки */}
        <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Главная
            </Link>
          </li>
          <li>
            <Link to="/catalog" onClick={() => setMenuOpen(false)}>
              Каталог
            </Link>
          </li>
          
          {/* Показываем корзину только для авторизованных пользователей */}
          {isAuthenticated && (
            <li>
              <Link to="/cart" onClick={() => setMenuOpen(false)} className="cart-link">
                Корзина
                {totalItems > 0 && (
                  <span className="cart-badge">{totalItems}</span>
                )}
              </Link>
            </li>
          )}

          {/* Показываем админ-панель только для администраторов */}
          {isAdmin && (
            <li>
              <Link to="/admin" onClick={() => setMenuOpen(false)}>
                Админ-панель
              </Link>
            </li>
          )}

          {/* Кнопка входа/выхода */}
          <li className="auth-button">
            {isAuthenticated ? (
              <div className="user-info">
                <span className="username">Привет, {user.username}!</span>
                <button onClick={handleLogout} className="logout-btn">
                  Выйти
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                <button className="login-btn">Войти</button>
              </Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
// Страница входа в систему
import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  // Состояния формы
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Если пользователь уже авторизован, перенаправляем на главную
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Обработчик отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Проверяем, что поля заполнены
    if (!username || !password) {
      setError('Пожалуйста, заполните все поля');
      setLoading(false);
      return;
    }

    // Пытаемся войти
    const result = login(username, password);
    
    if (result.success) {
      // Успешный вход - перенаправляем на главную
      navigate('/');
    } else {
      // Ошибка входа
      setError(result.message || 'Неверный логин или пароль');
    }
    
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <h1 className="login-title">Вход в систему</h1>
          <p className="login-subtitle">
            Войдите в свой аккаунт для продолжения
          </p>

          {/* Форма входа */}
          <form onSubmit={handleSubmit} className="login-form">
            {/* Поле логина */}
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Логин
              </label>
              <input
                type="text"
                id="username"
                className="form-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Введите логин"
                required
                autoComplete="username"
              />
            </div>

            {/* Поле пароля */}
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Пароль
              </label>
              <input
                type="password"
                id="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
                required
                autoComplete="current-password"
              />
            </div>

            {/* Сообщение об ошибке */}
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {/* Кнопка входа */}
            <button 
              type="submit" 
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Вход...' : 'Войти'}
            </button>
          </form>

          {/* Информация о тестовых аккаунтах */}
          <div className="login-info">
            <p className="info-title">Тестовые аккаунты:</p>
            <div className="test-accounts">
              <div className="test-account">
                <strong>Администратор:</strong>
                <span>Логин: admin | Пароль: admin123</span>
              </div>
              <div className="test-account">
                <strong>Пользователь:</strong>
                <span>Логин: user | Пароль: user123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


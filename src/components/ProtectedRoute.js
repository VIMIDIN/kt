// Компонент для защиты маршрутов (требует авторизации)
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './ProtectedRoute.css';

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  // Пока идет загрузка, ничего не показываем
  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  // Если пользователь не авторизован, перенаправляем на страницу входа
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Если требуется роль администратора, проверяем
  if (requiredRole === 'admin' && !isAdmin) {
    return (
      <div className="access-denied">
        <h2>Доступ запрещен</h2>
        <p>У вас нет прав для доступа к этой странице.</p>
      </div>
    );
  }

  // Если все проверки пройдены, показываем защищенный контент
  return children;
};

export default ProtectedRoute;


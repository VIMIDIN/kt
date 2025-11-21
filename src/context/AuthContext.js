// Контекст для управления авторизацией пользователей
import React, { createContext, useState, useContext, useEffect } from 'react';
import { users } from '../data/users';

// Создаем контекст авторизации
const AuthContext = createContext();

// Хук для использования контекста авторизации
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
};

// Провайдер контекста авторизации
export const AuthProvider = ({ children }) => {
  // Состояние текущего пользователя
  const [user, setUser] = useState(null);
  // Состояние загрузки
  const [loading, setLoading] = useState(true);

  // При загрузке приложения проверяем, есть ли сохраненный пользователь
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Функция входа в систему
  const login = (username, password) => {
    // Ищем пользователя в базе данных
    const foundUser = users.find(
      u => u.username === username && u.password === password
    );
    
    if (foundUser) {
      // Сохраняем пользователя в состояние и localStorage
      const userData = {
        username: foundUser.username,
        role: foundUser.role
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true };
    } else {
      return { success: false, message: 'Неверный логин или пароль' };
    }
  };

  // Функция выхода из системы
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Значение контекста
  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


// Главный компонент приложения
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Admin from './pages/Admin';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
        <div className="App">
          {/* Навигационная панель на всех страницах */}
          <Navbar />
          
          {/* Основной контент с маршрутизацией */}
          <main className="main-content">
            <Routes>
              {/* Публичные маршруты */}
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/login" element={<Login />} />
              
              {/* Защищенные маршруты (требуют авторизации) */}
              <Route 
                path="/cart" 
                element={
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                } 
              />
              
              {/* Админ-маршрут (требует роль admin) */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute requiredRole="admin">
                    <Admin />
                  </ProtectedRoute>
                } 
              />
              
              {/* Редирект на главную для несуществующих страниц */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          
          {/* Футер */}
          <footer className="footer">
            <div className="footer-content">
              <p>&copy; 2024 Real Madrid Shop. Все права защищены.</p>
              <p>Официальный магазин футбольного клуба Реал Мадрид</p>
            </div>
          </footer>
        </div>
      </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;


// src/components/MainPage.js
import React from 'react';
import './MainPage.css';

const MainPage = ({ onLoginClick, onCatalogClick }) => {
  const handleSelectHome = () => {
    alert('Чтобы выбрать дом, войдите в аккаунт или зарегистрируйтесь!');
  };

  const handleCatalog = () => {
    if (onCatalogClick) {
      onCatalogClick();
    }
  };

  const handleLogin = () => {
    if (onLoginClick) {
      onLoginClick();
    }
  };

  return (
    <div className="main-page">
      {/* Навигационная панель */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="logo">
            <div className="logo-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="logo-text">ДомашнийУют</span>
              <span className="logo-dot">.</span>
            </div>
          </div>
          
          <div className="nav-menu">
            <span className="nav-link active">Главная</span>
            <button className="nav-link-btn" onClick={handleCatalog}>
              Каталог
            </button>
            <button className="nav-link-btn" onClick={() => alert('Раздел "О нас" в разработке')}>
              О нас
            </button>
            <button className="nav-link-btn" onClick={() => alert('Раздел "Контакты" в разработке')}>
              Контакты
            </button>
          </div>
          
          <div className="nav-actions">
            <button className="nav-button" onClick={handleLogin}>
              <span className="nav-icon">👤</span>
              <span className="nav-button-text">Войти</span>
            </button>
            <button className="menu-button">
              <span className="menu-icon">☰</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Основной контент */}
      <div className="background-image"></div>
      
      <div className="content-container">
        {/* Овальный контейнер слева */}
        <div className="oval-left-container">
          <div className="text-content">
            <h1 className="main-title">
              Домашний уют — это атмосфера тепла в твоей квартире, 
              желание возвращаться туда после трудного дня, 
              особый, свойственный только твоему дому родной запах
            </h1>
          </div>
          
          <div className="button-container">
            <button className="main-button" onClick={handleSelectHome}>
              <span className="button-text">Выбрать дом</span>
              <span className="button-icon">→</span>
            </button>
          </div>
        </div>
        
        {/* Декоративные элементы справа */}
        <div className="decoration-right">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="line"></div>
        </div>
      </div>
      
      <div className="bottom-nav">
        <div className="nav-dot active"></div>
        <div className="nav-dot"></div>
        <div className="nav-dot"></div>
      </div>

      {/* Футер */}
      <footer className="main-footer">
        <div className="footer-content">
          <p>© 2024 ДомашнийУют. Все права защищены.</p>
          <div className="footer-links">
            <button className="footer-link" onClick={() => alert('Политика конфиденциальности')}>
              Политика конфиденциальности
            </button>
            <span className="footer-divider">|</span>
            <button className="footer-link" onClick={() => alert('Условия использования')}>
              Условия использования
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainPage;
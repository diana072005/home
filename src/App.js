// src/App.js
import React, { useState } from 'react';
import MainPage from './components/MainPage';
import RegistrationPage from './components/RegistrationPage';
import LoginPage from './components/LoginPage';
import CatalogPage from './components/CatalogPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('main');

  const navigateToMain = () => setCurrentPage('main');
  const navigateToRegister = () => setCurrentPage('register');
  const navigateToLogin = () => setCurrentPage('login');
  const navigateToCatalog = () => setCurrentPage('catalog');

  return (
    <div className="App">
      {currentPage === 'main' && (
        <MainPage 
          onLoginClick={navigateToLogin}
          onCatalogClick={navigateToCatalog}
        />
      )}
      
      {currentPage === 'register' && (
        <RegistrationPage 
          onBackClick={navigateToMain}
          onLoginClick={navigateToLogin}
        />
      )}
      
      {currentPage === 'login' && (
        <LoginPage 
          onBackClick={navigateToMain}
          onRegisterClick={navigateToRegister}
        />
      )}
      
      {currentPage === 'catalog' && (
        <CatalogPage 
          onBackClick={navigateToMain}
        />
      )}
    </div>
  );
}

export default App;
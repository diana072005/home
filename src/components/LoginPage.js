// src/components/LoginPage.js
import React, { useState } from 'react';
import './LoginPage.css';

const LoginPage = ({ onBackClick, onRegisterClick }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Данные для входа:', formData);
    // Здесь будет логика авторизации
    // После успешного входа можно перенаправить на главную
    // onBackClick();
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Вход в аккаунт</h1>
          <p>Добро пожаловать обратно!</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Электронная почта</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Введите ваш пароль"
              required
            />
            <div className="forgot-password">
              <button type="button" className="text-link">
                Забыли пароль?
              </button>
            </div>
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span>Запомнить меня</span>
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Войти
          </button>

          <div className="divider">
            <span>или</span>
          </div>

          <button type="button" className="social-btn google-btn">
            <span className="social-icon">G</span>
            <span>Войти через Google</span>
          </button>

          <button type="button" className="social-btn facebook-btn">
            <span className="social-icon">f</span>
            <span>Войти через Facebook</span>
          </button>

          <div className="register-link">
            Еще нет аккаунта? 
            <button type="button" className="text-link" onClick={onRegisterClick}>
              Зарегистрироваться
            </button>
          </div>
        </form>

        <div className="back-to-home">
          <button type="button" className="back-link" onClick={onBackClick}>
            ← Вернуться на главную
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
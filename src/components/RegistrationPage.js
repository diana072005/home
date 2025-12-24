// src/components/RegistrationPage.js
import React, { useState } from 'react';
import './RegistrationPage.css';

const RegistrationPage = ({ onBackClick, onLoginClick }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Регистрационные данные:', formData);
    // Здесь будет логика регистрации
    // После успешной регистрации можно перенаправить на главную
    alert('Регистрация успешна!');
    onBackClick();
  };

  return (
    <div className="registration-page">
      <div className="registration-container">
        <div className="registration-header">
          <h1>Регистрация</h1>
          <p>Создайте аккаунт для доступа к полному функционалу</p>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="name">Имя и фамилия</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Введите ваше имя и фамилию"
              required
            />
          </div>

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
            <label htmlFor="phone">Номер телефона</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+7 (900) 123-45-67"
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
              placeholder="Не менее 8 символов"
              required
              minLength="8"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Подтверждение пароля</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Повторите пароль"
              required
              minLength="8"
            />
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" required />
              <span>Я согласен с условиями пользовательского соглашения</span>
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Зарегистрироваться
          </button>

          <div className="login-link">
            Уже есть аккаунт? 
            <button type="button" className="text-link" onClick={onLoginClick}>
              Войти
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

export default RegistrationPage;
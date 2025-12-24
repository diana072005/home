// src/components/CatalogPage.js - С ФОТОАЛЬБОМОМ И НОМЕРОМ ТЕЛЕФОНА
import React, { useState } from 'react';
import './CatalogPage.css';

const CatalogPage = ({ onBackClick }) => {
  const [filters, setFilters] = useState({
    category: 'all',
    transactionType: 'all',
    minPrice: '',
    maxPrice: '',
    district: '',
    propertyType: 'all',
    rooms: '',
    sortBy: 'newest'
  });

  const [showPhoneForListing, setShowPhoneForListing] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState({});

  // Моковые данные с несколькими фото для каждого объявления
  const listings = [
    {
      id: 1,
      title: 'Уютная 2-комнатная квартира в центре',
      description: 'Светлая квартира с современным ремонтом, вид на парк. Кухня-гостиная 25 м², балкон застеклен, санузел раздельный.',
      price: 15000000,
      category: 'apartment',
      transactionType: 'buy',
      district: 'Центральный',
      rooms: 2,
      area: 65,
      phone: '+7 (999) 123-45-67',
      images: [
        'https://avatars.mds.yandex.net/i?id=da6b6aadaa6cdb651f5c503f41e7cc0f3ae312d4-5220454-images-thumbs&n=13',
        'https://avatars.mds.yandex.net/i?id=b87af76a4945a563a28370d973a626a0d7e9d0e1-8972573-images-thumbs&n=13',
        'https://avatars.mds.yandex.net/i?id=495c9ca6d63d043df71b7e3b8cf2fca8a06b183c-4382295-images-thumbs&n=13',
        'https://i.pinimg.com/originals/b5/fa/dd/b5fadd484b9d5bdc5ea81c80c6a8a0d7.jpg'
      ],
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'Загородный дом с участком 10 соток',
      description: 'Новый дом в эко-поселке, все коммуникации. Два этажа, камин, гараж на 2 авто, летняя терраса.',
      price: 8500000,
      category: 'house',
      transactionType: 'buy',
      district: 'Пригород',
      rooms: 4,
      area: 120,
      phone: '+7 (999) 234-56-78',
      images: [
        'https://st.hzcdn.com/simgs/5561cc5b0564b6bf_16-7198/home-design.jpg',
        'https://i.pinimg.com/originals/76/85/d5/7685d54e3f01a0074fefa44b6ea1ecb5.jpg',
        'https://antini.ru/assets/images/news2/Living-Room-Details.png',
        'https://m.kostromka.ru/belorukov/derevni/kostroma/img/IMG_8557-1950.jpg'
      ],
      date: '2024-01-14'
    },
    {
      id: 3,
      title: 'Квартира в аренду на длительный срок',
      description: 'Современный ремонт, меблированная, рядом с метро. Встроенная кухня, кондиционер, интернет.',
      price: 45000,
      category: 'apartment',
      transactionType: 'rent',
      district: 'Северный',
      rooms: 3,
      area: 75,
      phone: '+7 (999) 345-67-89',
      images: [
        'https://avatars.mds.yandex.net/i?id=3739d3df5dffd99ac4a6bbcebec51f7aaa5b5c61-5855963-images-thumbs&n=13',
        'https://masheka.by/uploads/posts/2025-07/4ad9318bbdc508b5092890050e5d1607.jpg',
        'https://1kuhonyi.ru/wp-content/uploads/2019/10/Кухня-недорогая-мдф-010.jpg'
      ],
      date: '2025-01-13'
    },
    {
      id: 4,
      title: 'Продажа земельного участка под строительство',
      description: 'Участок 15 соток в развивающемся районе. Все коммуникации по границе, подъездная дорога.',
      price: 3000000,
      category: 'land',
      transactionType: 'sell',
      district: 'Северный',
      area: 1500,
      phone: '+7 (999) 456-78-90',
      images: [
        'https://s0.rbk.ru/v6_top_pics/media/img/5/18/346899008820185.jpeg',
        'https://img.dmclk.ru/c960x640q80/vitrina/owner/f0/df/f0dffc22d7014c7d929910691c91dad1.jpg',
        'https://afystatic.ru/files/vpbb/full/c/cc/ccaf3c44855b64700bf702000879463900.webp'
      ],
      date: '2024-01-12'
    },
    {
      id: 5,
      title: 'Студия в аренду посуточно',
      description: 'Отделка от застройщика, готово к заселению. Вся необходимая техника, уборка включена.',
      price: 2500,
      category: 'apartment',
      transactionType: 'rent',
      district: 'Западный',
      rooms: 1,
      area: 35,
      phone: '+7 (999) 567-89-01',
      images: [
        'https://img.rl0.ru/afisha/e1500x-i/daily.afisha.ru/uploads/images/c/15/c1537b12727b0fdfd8dd2a39a059f8fc.jpg',
        'https://bigfoto.name/uploads/posts/2021-12/1638940233_3-bigfoto-name-p-pik-severnii-v-interere-3.jpg'
      ],
      date: '2024-01-11'
    },
    {
      id: 6,
      title: 'Продажа коттеджа у озера',
      description: 'Дом для круглогодичного проживания, 2 этажа. Сауна, баня, причал для лодки, охраняемая территория.',
      price: 12000000,
      category: 'house',
      transactionType: 'sell',
      district: 'Озерный',
      rooms: 5,
      area: 180,
      phone: '+7 (999) 678-90-12',
      images: [
        'https://i.pinimg.com/originals/1a/be/8f/1abe8f96cb7423444f0247d307dcdb2b.jpg',
        'https://avatars.mds.yandex.net/i?id=6d20a874c8afd523b0c9d71e7d84d1245e750b7d-4034574-images-thumbs&n=13',
        'https://architizer-prod.imgix.net/media/138243219994721._a_house_on_the_cliff_photo_300dpi_w1728.jpg',
        'https://img.freepik.com/premium-photo/sauna-room-wellness-complex_508835-10617.jpg?semt=ais_hybrid&w=740&q=80',
        'https://avatars.mds.yandex.net/i?id=628d35867f1902c94eb362b29d665fd5c818d9c0-5877394-images-thumbs&n=13'
      ],
      date: '2024-01-10'
    }
  ];

  const [filteredListings, setFilteredListings] = useState(listings);

  // Функция показа телефона
  const handleShowPhone = (listingId, phone) => {
    setShowPhoneForListing(listingId === showPhoneForListing ? null : listingId);
    
    if (listingId !== showPhoneForListing) {
      // Можно добавить логику отслеживания показа телефона
      console.log(`Показан телефон для объявления ${listingId}: ${phone}`);
    }
  };

  // Навигация по фотоальбому
  const handleNextImage = (listingId, e) => {
    e.stopPropagation();
    const currentIndex = currentImageIndex[listingId] || 0;
    const listing = listings.find(l => l.id === listingId);
    const nextIndex = (currentIndex + 1) % listing.images.length;
    setCurrentImageIndex({
      ...currentImageIndex,
      [listingId]: nextIndex
    });
  };

  const handlePrevImage = (listingId, e) => {
    e.stopPropagation();
    const currentIndex = currentImageIndex[listingId] || 0;
    const listing = listings.find(l => l.id === listingId);
    const prevIndex = currentIndex === 0 ? listing.images.length - 1 : currentIndex - 1;
    setCurrentImageIndex({
      ...currentImageIndex,
      [listingId]: prevIndex
    });
  };

  // Функция выбора конкретного изображения
  const handleSelectImage = (listingId, imageIndex) => {
    setCurrentImageIndex({
      ...currentImageIndex,
      [listingId]: imageIndex
    });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const applyFilters = () => {
    let filtered = [...listings];

    if (filters.category !== 'all') {
      filtered = filtered.filter(item => item.category === filters.category);
    }

    if (filters.transactionType !== 'all') {
      filtered = filtered.filter(item => item.transactionType === filters.transactionType);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(item => item.price >= parseInt(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(item => item.price <= parseInt(filters.maxPrice));
    }

    if (filters.district) {
      filtered = filtered.filter(item => 
        item.district.toLowerCase().includes(filters.district.toLowerCase())
      );
    }

    if (filters.propertyType !== 'all') {
      filtered = filtered.filter(item => item.category === filters.propertyType);
    }

    if (filters.rooms) {
      filtered = filtered.filter(item => {
        if (filters.rooms === '5+') {
          return item.rooms >= 5;
        }
        return item.rooms === parseInt(filters.rooms);
      });
    }

    switch(filters.sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      default:
        break;
    }

    setFilteredListings(filtered);
  };

  const resetFilters = () => {
    setFilters({
      category: 'all',
      transactionType: 'all',
      minPrice: '',
      maxPrice: '',
      district: '',
      propertyType: 'all',
      rooms: '',
      sortBy: 'newest'
    });
    setFilteredListings(listings);
    setShowPhoneForListing(null);
  };

  const formatPrice = (price) => {
    if (price < 10000) {
      return new Intl.NumberFormat('ru-RU').format(price) + ' ₽/мес';
    }
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  const getCategoryName = (category) => {
    switch(category) {
      case 'apartment': return 'Квартира';
      case 'house': return 'Дом';
      case 'land': return 'Участок';
      default: return category;
    }
  };

  const getTransactionName = (type) => {
    switch(type) {
      case 'buy': return 'Купить';
      case 'sell': return 'Продать';
      case 'rent': return 'Снять';
      default: return type;
    }
  };

  return (
    <div className="catalog-page">
      <nav className="catalog-nav">
        <div className="catalog-nav-container">
          <button className="back-button" onClick={onBackClick}>
            ← На главную
          </button>
          <h1 className="catalog-title">Каталог недвижимости</h1>
          <div className="catalog-stats">
            Найдено: {filteredListings.length} объектов
          </div>
        </div>
      </nav>

      <div className="catalog-container">
        <div className="filters-panel">
          <div className="filters-header">
            <h3>Фильтры</h3>
            <button className="reset-filters" onClick={resetFilters}>
              Сбросить все
            </button>
          </div>

          <div className="filter-group">
            <label>Тип сделки</label>
            <div className="transaction-buttons">
              <button 
                className={`transaction-btn ${filters.transactionType === 'all' ? 'active' : ''}`}
                onClick={() => setFilters({...filters, transactionType: 'all'})}
              >
                Все
              </button>
              <button 
                className={`transaction-btn ${filters.transactionType === 'buy' ? 'active' : ''}`}
                onClick={() => setFilters({...filters, transactionType: 'buy'})}
              >
                Купить
              </button>
              <button 
                className={`transaction-btn ${filters.transactionType === 'sell' ? 'active' : ''}`}
                onClick={() => setFilters({...filters, transactionType: 'sell'})}
              >
                Продать
              </button>
              <button 
                className={`transaction-btn ${filters.transactionType === 'rent' ? 'active' : ''}`}
                onClick={() => setFilters({...filters, transactionType: 'rent'})}
              >
                Снять
              </button>
            </div>
          </div>

          <div className="filter-group">
            <label>Категория объекта</label>
            <div className="category-buttons">
              <button 
                className={`category-btn ${filters.category === 'all' ? 'active' : ''}`}
                onClick={() => setFilters({...filters, category: 'all'})}
              >
                Все
              </button>
              <button 
                className={`category-btn ${filters.category === 'apartment' ? 'active' : ''}`}
                onClick={() => setFilters({...filters, category: 'apartment'})}
              >
                Квартиры
              </button>
              <button 
                className={`category-btn ${filters.category === 'house' ? 'active' : ''}`}
                onClick={() => setFilters({...filters, category: 'house'})}
              >
                Дома
              </button>
              <button 
                className={`category-btn ${filters.category === 'land' ? 'active' : ''}`}
                onClick={() => setFilters({...filters, category: 'land'})}
              >
                Участки
              </button>
            </div>
          </div>

          <div className="filter-group">
            <label>Цена</label>
            <div className="price-filters">
              <input
                type="number"
                name="minPrice"
                placeholder="От"
                value={filters.minPrice}
                onChange={handleFilterChange}
                className="price-input"
              />
              <span className="price-separator">—</span>
              <input
                type="number"
                name="maxPrice"
                placeholder="До"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="price-input"
              />
            </div>
          </div>

          <div className="filter-group">
            <label>Район</label>
            <input
              type="text"
              name="district"
              placeholder="Введите район"
              value={filters.district}
              onChange={handleFilterChange}
              className="district-input"
            />
          </div>

          <div className="filter-group">
            <label>Количество комнат</label>
            <div className="rooms-buttons">
              {[1, 2, 3, 4, '5+'].map(num => (
                <button
                  key={num}
                  className={`room-btn ${filters.rooms === num.toString() ? 'active' : ''}`}
                  onClick={() => setFilters({...filters, rooms: num.toString()})}
                >
                  {num === '5+' ? '5+' : num}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Сортировка</label>
            <select 
              name="sortBy" 
              value={filters.sortBy}
              onChange={handleFilterChange}
              className="sort-select"
            >
              <option value="newest">Сначала новые</option>
              <option value="oldest">Сначала старые</option>
              <option value="price_asc">Цена по возрастанию</option>
              <option value="price_desc">Цена по убыванию</option>
            </select>
          </div>

          <button className="apply-filters" onClick={applyFilters}>
            Применить фильтры
          </button>
        </div>

        <div className="listings-container">
          <div className="listings-header">
            <h2>Доступные объекты</h2>
            <div className="listings-sort">
              <span>Сортировка: </span>
              <select 
                name="sortBy" 
                value={filters.sortBy}
                onChange={handleFilterChange}
                className="mobile-sort"
              >
                <option value="newest">Новые</option>
                <option value="price_asc">Дешевые</option>
                <option value="price_desc">Дорогие</option>
              </select>
            </div>
          </div>

          {filteredListings.length === 0 ? (
            <div className="no-results">
              <h3>По вашему запросу ничего не найдено</h3>
              <p>Попробуйте изменить параметры фильтров</p>
              <button className="reset-btn" onClick={resetFilters}>
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="listings-grid">
              {filteredListings.map(listing => {
                const currentIndex = currentImageIndex[listing.id] || 0;
                
                return (
                  <div key={listing.id} className="listing-card">
                    <div className="listing-image">
                      {/* Основное фото с навигацией */}
                      <div className="main-image-container">
                        <img 
                          src={listing.images[currentIndex]} 
                          alt={`${listing.title} - фото ${currentIndex + 1}`}
                          className="main-image"
                        />
                        
                        {/* Кнопки навигации по фото */}
                        {listing.images.length > 1 && (
                          <>
                            <button 
                              className="image-nav-btn prev-btn"
                              onClick={(e) => handlePrevImage(listing.id, e)}
                            >
                              ←
                            </button>
                            <button 
                              className="image-nav-btn next-btn"
                              onClick={(e) => handleNextImage(listing.id, e)}
                            >
                              →
                            </button>
                            
                            {/* Индикатор фото */}
                            <div className="image-counter">
                              {currentIndex + 1} / {listing.images.length}
                            </div>
                          </>
                        )}
                        
                        <span className={`listing-category ${listing.transactionType}`}>
                          {getTransactionName(listing.transactionType)}
                        </span>
                        <span className="listing-type">
                          {getCategoryName(listing.category)}
                        </span>
                      </div>
                      
                      {/* Миниатюры фото */}
                      {listing.images.length > 1 && (
                        <div className="image-thumbnails">
                          {listing.images.map((img, index) => (
                            <div 
                              key={index}
                              className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
                              onClick={() => handleSelectImage(listing.id, index)}
                            >
                              <img src={img} alt={`Миниатюра ${index + 1}`} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="listing-content">
                      <h3 className="listing-title">{listing.title}</h3>
                      <p className="listing-description">{listing.description}</p>
                      
                      <div className="listing-details">
                        <div className="detail-item">
                          <span className="detail-label">Район:</span>
                          <span className="detail-value">{listing.district}</span>
                        </div>
                        {listing.rooms && (
                          <div className="detail-item">
                            <span className="detail-label">Комнат:</span>
                            <span className="detail-value">{listing.rooms}</span>
                          </div>
                        )}
                        <div className="detail-item">
                          <span className="detail-label">Площадь:</span>
                          <span className="detail-value">{listing.area} м²</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Фото:</span>
                          <span className="detail-value">{listing.images.length} шт</span>
                        </div>
                      </div>
                      
                      <div className="listing-footer">
                        <div className="listing-price">{formatPrice(listing.price)}</div>
                        <div className="listing-actions">
                          <button className="listing-btn details-btn">
                            Подробнее
                          </button>
                          
                          {/* Кнопка связаться с показом телефона */}
                          <div className="contact-container">
                            {showPhoneForListing === listing.id ? (
                              <div className="phone-display">
                                <div className="phone-number">
                                  <span className="phone-icon">📱</span>
                                  {listing.phone}
                                </div>
                                <button 
                                  className="listing-btn copy-btn"
                                  onClick={() => {
                                    navigator.clipboard.writeText(listing.phone);
                                    alert('Номер скопирован в буфер обмена!');
                                  }}
                                >
                                  Копировать
                                </button>
                                <button 
                                  className="listing-btn hide-btn"
                                  onClick={() => setShowPhoneForListing(null)}
                                >
                                  Скрыть
                                </button>
                              </div>
                            ) : (
                              <button 
                                className="listing-btn contact-btn"
                                onClick={() => handleShowPhone(listing.id, listing.phone)}
                              >
                                <span className="phone-icon-btn">📞</span>
                                Связаться
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;
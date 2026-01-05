import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomeStyles.css';

function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('recommended');
  const [loading, setLoading] = useState(true);
  
  // 模拟轮播图数据
  const slides = [
    {
      id: 1,
      image: 'https://via.placeholder.com/1200x400?text=Summer+Sale',
      title: '夏季大促销',
      description: '全场商品低至5折，限时抢购！',
      buttonText: '立即查看'
    },
    {
      id: 2,
      image: 'https://via.placeholder.com/1200x400?text=New+Arrivals',
      title: '新品上市',
      description: '探索本季最新时尚单品',
      buttonText: '新品专区'
    },
    {
      id: 3,
      image: 'https://via.placeholder.com/1200x400?text=Exclusive+Offers',
      title: '会员专享',
      description: '会员购物享额外9折优惠',
      buttonText: '会员中心'
    }
  ];
  
  // 模拟推荐商品数据
  const recommendedProducts = Array.from({ length: 8 }, (_, index) => ({
    id: index + 1,
    name: `精选商品 ${index + 1}`,
    price: Math.floor(Math.random() * 2000) + 100,
    originalPrice: Math.floor(Math.random() * 3000) + 200,
    discount: `${Math.floor(Math.random() * 30) + 70}折`,
    image: `https://via.placeholder.com/300?text=Product+${index + 1}`,
    rating: Math.random() * 1 + 4, // 4.0-5.0
    isNew: index < 3,
    isHot: index % 2 === 0
  }));
  
  // 模拟最新动态数据
  const latestNews = [
    {
      id: 1,
      title: '品牌年度盛典即将开启',
      date: '2023-06-15',
      image: 'https://via.placeholder.com/400x200?text=Event+1',
      views: 1234
    },
    {
      id: 2,
      title: '夏季新品系列全面上线',
      date: '2023-06-10',
      image: 'https://via.placeholder.com/400x200?text=Event+2',
      views: 892
    },
    {
      id: 3,
      title: '会员积分兑换活动开始啦',
      date: '2023-06-05',
      image: 'https://via.placeholder.com/400x200?text=Event+3',
      views: 675
    }
  ];
  
  // 模拟热门活动数据
  const hotActivities = [
    {
      id: 1,
      title: '限时秒杀',
      time: '每天10:00-12:00',
      image: 'https://via.placeholder.com/300x200?text=Activity+1',
      participants: '3.2万人参与'
    },
    {
      id: 2,
      title: '满减优惠',
      time: '全场满300减50',
      image: 'https://via.placeholder.com/300x200?text=Activity+2',
      participants: '2.8万人参与'
    },
    {
      id: 3,
      title: '新品预售',
      time: '预售享优先发货',
      image: 'https://via.placeholder.com/300x200?text=Activity+3',
      participants: '1.5万人参与'
    },
    {
      id: 4,
      title: '品牌联合活动',
      time: '多品牌联合优惠',
      image: 'https://via.placeholder.com/300x200?text=Activity+4',
      participants: '4.1万人参与'
    }
  ];
  
  // 模拟特色服务数据
  const featuredServices = [
    { id: 1, name: '7天无理由退换', icon: '🔄' },
    { id: 2, name: '满99元免运费', icon: '🚚' },
    { id: 3, name: '正品保障', icon: '✅' },
    { id: 4, name: '专属客服', icon: '👩💼' }
  ];
  
  // 轮播图自动切换
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(timer);
  }, [slides.length]);
  
  // 模拟数据加载
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);
  
  // 渲染加载状态
  if (loading) {
    return (
      <div className="home-container">
        <div className="loading">加载中...</div>
      </div>
    );
  }
  
  return (
    <div className="home-container">
      {/* 轮播图 */}
      <div className="carousel">
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div 
              key={slide.id} 
              className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ left: `${(index - currentSlide) * 100}%` }}
            >
              <div className="slide-content">
                <img src={slide.image} alt={slide.title} className="slide-image" />
                <div className="slide-text">
                  <h2 className="slide-title">{slide.title}</h2>
                  <p className="slide-description">{slide.description}</p>
                  <button className="slide-button">{slide.buttonText}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* 轮播控制按钮 */}
        <div className="carousel-controls">
          {slides.map((_, index) => (
            <button 
              key={index} 
              className={`control-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
        
        {/* 前后切换按钮 */}
        <button 
          className="carousel-prev"
          onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
        >
          ‹
        </button>
        <button 
          className="carousel-next"
          onClick={() => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
        >
          ›
        </button>
      </div>
      
      {/* 内容标签 */}
      <div className="content-tabs">
        <button 
          className={`tab-button ${activeTab === 'recommended' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommended')}
        >
          推荐商品
        </button>
        <button 
          className={`tab-button ${activeTab === 'latest' ? 'active' : ''}`}
          onClick={() => setActiveTab('latest')}
        >
          最新动态
        </button>
        <button 
          className={`tab-button ${activeTab === 'activities' ? 'active' : ''}`}
          onClick={() => setActiveTab('activities')}
        >
          热门活动
        </button>
      </div>
      
      {/* 推荐商品区域 */}
      <div className={`tab-content ${activeTab === 'recommended' ? 'active' : 'hidden'}`}>
        <div className="recommended-section">
          <div className="section-header">
            <h2>为您推荐</h2>
            <Link to="/store" className="view-more">查看更多</Link>
          </div>
          
          <div className="products-grid">
            {recommendedProducts.map((product) => (
              <div key={product.id} className="product-card">
                {/* 商品标签 */}
                <div className="product-tags">
                  {product.isNew && <span className="tag new">新品</span>}
                  {product.isHot && <span className="tag hot">热卖</span>}
                  <span className="tag discount">{product.discount}</span>
                </div>
                
                {/* 商品图片 */}
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                
                {/* 商品信息 */}
                <div className="product-info">
                  <div className="product-rating">
                    <span className="rating">{product.rating.toFixed(1)}</span>
                  </div>
                  
                  <h3 className="product-name">{product.name}</h3>
                  
                  <div className="product-price-container">
                    <span className="product-price">¥{product.price.toLocaleString()}</span>
                    <span className="original-price">¥{product.originalPrice.toLocaleString()}</span>
                  </div>
                </div>
                
                {/* 商品链接 */}
                <Link 
                  to={`/detail/${product.id}`} 
                  className="product-link"
                >
                  查看详情
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* 最新动态区域 */}
      <div className={`tab-content ${activeTab === 'latest' ? 'active' : 'hidden'}`}>
        <div className="latest-section">
          <div className="section-header">
            <h2>最新动态</h2>
            <Link to="/news" className="view-more">全部动态</Link>
          </div>
          
          <div className="news-grid">
            {latestNews.map((news) => (
              <div key={news.id} className="news-card">
                <div className="news-image">
                  <img src={news.image} alt={news.title} />
                </div>
                <div className="news-content">
                  <h3 className="news-title">{news.title}</h3>
                  <div className="news-meta">
                    <span className="news-date">{news.date}</span>
                    <span className="news-views">👁️ {news.views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* 热门活动区域 */}
      <div className={`tab-content ${activeTab === 'activities' ? 'active' : 'hidden'}`}>
        <div className="activities-section">
          <div className="section-header">
            <h2>热门活动</h2>
            <Link to="/activities" className="view-more">全部活动</Link>
          </div>
          
          <div className="activities-grid">
            {hotActivities.map((activity) => (
              <div key={activity.id} className="activity-card">
                <div className="activity-image">
                  <img src={activity.image} alt={activity.title} />
                </div>
                <div className="activity-content">
                  <h3 className="activity-title">{activity.title}</h3>
                  <p className="activity-time">{activity.time}</p>
                  <div className="activity-participants">{activity.participants}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* 特色服务 */}
      <div className="services-section">
        <div className="services-grid">
          {featuredServices.map((service) => (
            <div key={service.id} className="service-item">
              <div className="service-icon">{service.icon}</div>
              <div className="service-name">{service.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
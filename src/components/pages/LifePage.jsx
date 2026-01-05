import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/LifeStyles.css';

function LifePage() {
  const [lifestyleCategories, setLifestyleCategories] = useState([]);
  const [featuredContent, setFeaturedContent] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 模拟获取生活方式数据
  useEffect(() => {
    const fetchLifeStyleData = async () => {
      try {
        setLoading(true);
        // 模拟API请求延迟
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // 模拟生活分类数据
        const mockCategories = [
          { id: 'travel', name: '旅行', icon: '✈️' },
          { id: 'food', name: '美食', icon: '🍜' },
          { id: 'fitness', name: '健身', icon: '🏃' },
          { id: 'beauty', name: '美容', icon: '💄' },
          { id: 'home', name: '家居', icon: '🏠' },
          { id: 'reading', name: '阅读', icon: '📚' },
          { id: 'pet', name: '宠物', icon: '🐶' },
          { id: 'tech', name: '数码', icon: '📱' }
        ];
        
        // 模拟精选内容
        const mockFeaturedContent = Array.from({ length: 6 }, (_, index) => ({
          id: index + 1,
          title: `探索${['健康生活', '极简主义', '可持续发展', '城市生活', '自然探索', '艺术鉴赏'][index % 6]}的奥秘`,
          excerpt: '发现日常生活中的小确幸，让每一天都充满意义和乐趣。从身边的小事做起，拥抱更美好的生活方式。',
          image: `https://via.placeholder.com/600x400?text=Lifestyle+Content+${index + 1}`,
          category: mockCategories[index % mockCategories.length].id,
          views: Math.floor(Math.random() * 10000) + 1000,
          likes: Math.floor(Math.random() * 5000) + 500,
          isNew: index < 2
        }));
        
        // 模拟生活服务
        const mockServices = [
          { id: 'cleaning', name: '家政保洁', icon: '🧹', description: '专业家政服务，让您的家焕然一新' },
          { id: 'delivery', name: '生鲜配送', icon: '🥬', description: '新鲜食材，快速送达，健康生活从这里开始' },
          { id: 'education', name: '在线教育', icon: '🎓', description: '优质课程，随时随地学习新知识' },
          { id: 'entertainment', name: '休闲娱乐', icon: '🎮', description: '丰富多样的娱乐选择，放松身心' },
          { id: 'finance', name: '理财服务', icon: '💰', description: '专业理财建议，让资产稳步增长' },
          { id: 'healthcare', name: '健康管理', icon: '🏥', description: '个性化健康方案，守护您和家人的健康' }
        ];
        
        setLifestyleCategories(mockCategories);
        setFeaturedContent(mockFeaturedContent);
        setServices(mockServices);
        setError('');
      } catch (err) {
        setError('获取生活方式内容失败，请稍后再试');
        console.error('Failed to fetch lifestyle data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLifeStyleData();
  }, []);

  // 渲染加载状态
  if (loading) {
    return (
      <div className="life-container">
        <div className="loading">加载生活方式内容中...</div>
      </div>
    );
  }

  // 渲染错误状态
  if (error) {
    return (
      <div className="life-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="life-container">
      {/* 页面标题和描述 */}
      <div className="page-header">
        <h1>生活方式</h1>
        <p>探索丰富多样的生活方式，发现更多美好与可能性</p>
      </div>

      {/* 生活分类导航 */}
      <div className="categories-section">
        <div className="section-title">
          <h2>生活分类</h2>
        </div>
        <div className="categories-grid">
          {lifestyleCategories.map(category => (
            <div key={category.id} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <div className="category-name">{category.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 精选内容 */}
      <div className="featured-section">
        <div className="section-title">
          <h2>精选内容</h2>
          <Link to="/more-content" className="view-more">查看更多</Link>
        </div>
        <div className="featured-grid">
          {featuredContent.map((content) => (
            <div key={content.id} className="content-card">
              {/* 内容图片 */}
              <div className="content-image">
                <img src={content.image} alt={content.title} />
                {content.isNew && <span className="new-badge">新品</span>}
              </div>
              
              {/* 内容信息 */}
              <div className="content-info">
                <h3 className="content-title">{content.title}</h3>
                <p className="content-excerpt">{content.excerpt}</p>
                
                {/* 内容统计 */}
                <div className="content-stats">
                  <span className="stats-item">👁️ {content.views.toLocaleString()}</span>
                  <span className="stats-item">❤️ {content.likes.toLocaleString()}</span>
                </div>
              </div>
              
              {/* 内容链接 */}
              <Link 
                to={`/content/${content.id}`} 
                className="content-link"
              >
                阅读全文
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* 生活服务 */}
      <div className="services-section">
        <div className="section-title">
          <h2>生活服务</h2>
        </div>
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-description">{service.description}</p>
              <button className="service-button">立即体验</button>
            </div>
          ))}
        </div>
      </div>

      {/* 用户评价轮播 */}
      <div className="testimonials-section">
        <div className="section-title">
          <h2>用户评价</h2>
        </div>
        <div className="testimonials-slider">
          <div className="testimonial-slide active">
            <div className="testimonial-content">
              <div className="testimonial-text">"通过这个平台，我发现了很多有趣的生活方式，让我的生活变得更加丰富多彩。"</div>
              <div className="testimonial-author">— 张女士，32岁</div>
            </div>
          </div>
          <div className="testimonial-slide">
            <div className="testimonial-content">
              <div className="testimonial-text">"生活服务板块非常实用，帮我解决了很多日常问题，节省了大量时间。"</div>
              <div className="testimonial-author">— 李先生，40岁</div>
            </div>
          </div>
          <div className="testimonial-slide">
            <div className="testimonial-content">
              <div className="testimonial-text">"这里的精选内容质量很高，每次阅读都能给我带来新的启发和思考。"</div>
              <div className="testimonial-author">— 王女士，28岁</div>
            </div>
          </div>
        </div>
        
        {/* 轮播控制 */}
        <div className="slider-controls">
          <button className="control-dot active"></button>
          <button className="control-dot"></button>
          <button className="control-dot"></button>
        </div>
      </div>
    </div>
  );
}

export default LifePage;
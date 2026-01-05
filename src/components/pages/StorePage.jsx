import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/StoreStyles.css';

function StorePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isMobile = window.innerWidth < 768;

  // 模拟获取商品和分类数据
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // 模拟API请求延迟
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟分类数据
        const mockCategories = [
          { id: 'all', name: '全部' },
          { id: 'electronics', name: '电子产品' },
          { id: 'clothing', name: '服装鞋包' },
          { id: 'home', name: '家居生活' },
          { id: 'beauty', name: '美妆个护' },
          { id: 'sports', name: '运动户外' }
        ];
        
        // 模拟商品数据
        const mockProducts = Array.from({ length: 12 }, (_, index) => ({
          id: index + 1,
          name: `精选商品 ${index + 1}`,
          price: Math.floor(Math.random() * 2000) + 100,
          originalPrice: Math.floor(Math.random() * 3000) + 200,
          discount: `${Math.floor(Math.random() * 30) + 70}折`,
          image: `https://via.placeholder.com/300?text=Product+${index + 1}`,
          category: mockCategories[Math.floor(Math.random() * (mockCategories.length - 1)) + 1].id,
          rating: Math.random() * 1 + 4, // 4.0-5.0
          reviewCount: Math.floor(Math.random() * 2000) + 100,
          isNew: index < 4,
          isHot: index % 3 === 0
        }));
        
        setCategories(mockCategories);
        setProducts(mockProducts);
        setError('');
      } catch (err) {
        setError('获取商品列表失败，请稍后再试');
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // 筛选和排序商品
  const getFilteredAndSortedProducts = () => {
    let filtered = [...products];
    
    // 筛选分类
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    // 排序
    switch (sortBy) {
      case 'priceAsc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'priceDesc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'default':
      default:
        // 默认排序
        break;
    }
    
    return filtered;
  };

  const filteredProducts = getFilteredAndSortedProducts();

  // 渲染加载状态
  if (loading) {
    return (
      <div className="store-container">
        <div className="loading">加载商品中...</div>
      </div>
    );
  }

  // 渲染错误状态
  if (error) {
    return (
      <div className="store-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="store-container">
      {/* 页面标题和描述 */}
      <div className="page-header">
        <h1>商品商场</h1>
        <p>探索我们丰富的商品品类，享受优质购物体验</p>
      </div>

      {/* 筛选和排序工具栏 */}
      <div className="toolbar">
        {/* 移动端分类选择器 */}
        {isMobile && (
          <div className="mobile-filter">
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-select"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="default">默认排序</option>
              <option value="priceAsc">价格从低到高</option>
              <option value="priceDesc">价格从高到低</option>
              <option value="rating">评分最高</option>
              <option value="newest">最新上架</option>
            </select>
          </div>
        )}

        {/* 桌面端工具栏 */}
        {!isMobile && (
          <>
            <div className="category-filter">
              <span className="filter-label">分类:</span>
              <div className="category-buttons">
                {categories.map(category => (
                  <button
                    key={category.id}
                    className={`category-button ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="sort-filter">
              <span className="filter-label">排序:</span>
              <div className="sort-buttons">
                <button
                  className={`sort-button ${sortBy === 'default' ? 'active' : ''}`}
                  onClick={() => setSortBy('default')}
                >
                  默认
                </button>
                <button
                  className={`sort-button ${sortBy === 'priceAsc' ? 'active' : ''}`}
                  onClick={() => setSortBy('priceAsc')}
                >
                  价格 ↑
                </button>
                <button
                  className={`sort-button ${sortBy === 'priceDesc' ? 'active' : ''}`}
                  onClick={() => setSortBy('priceDesc')}
                >
                  价格 ↓
                </button>
                <button
                  className={`sort-button ${sortBy === 'rating' ? 'active' : ''}`}
                  onClick={() => setSortBy('rating')}
                >
                  评分
                </button>
                <button
                  className={`sort-button ${sortBy === 'newest' ? 'active' : ''}`}
                  onClick={() => setSortBy('newest')}
                >
                  最新
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* 商品列表 */}
      <div className="products-section">
        {filteredProducts.length > 0 ? (
          <>
            <div className="results-info">
              共找到 <span className="result-count">{filteredProducts.length}</span> 件商品
            </div>
            
            <div className="products-grid">
              {filteredProducts.map((product) => (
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
                      <span className="review-count">({product.reviewCount})</span>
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
          </>
        ) : (
          <div className="no-results">
            暂无符合条件的商品
          </div>
        )}
      </div>
    </div>
  );
}

export default StorePage;
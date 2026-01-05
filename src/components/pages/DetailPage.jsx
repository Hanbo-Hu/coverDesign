import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/DetailStyles.css';

function DetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const isMobile = window.innerWidth < 768;

  // 模拟获取商品详情数据
  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        // 模拟API请求延迟
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // 这里应该是实际的API调用，现在使用模拟数据
        const mockProduct = {
          id: id,
          name: '高级智能手表 Pro',
          price: 1599,
          originalPrice: 1999,
          discount: '8折',
          images: [
            'https://via.placeholder.com/600x600',
            'https://via.placeholder.com/600x600',
            'https://via.placeholder.com/600x600',
            'https://via.placeholder.com/600x600'
          ],
          colors: ['黑色', '银色', '金色', '蓝色'],
          sizes: ['标准', '加大'],
          description: '这款高级智能手表融合了最新科技与时尚设计，支持心率监测、睡眠分析、运动追踪等多项功能。50米防水设计，续航长达7天，让您的健康管理更加轻松便捷。',
          features: [
            '1.3英寸AMOLED触控屏',
            '心率、血氧、睡眠监测',
            '50米防水等级',
            '7天超长续航',
            '多运动模式支持',
            'NFC支付功能',
            '智能通知提醒'
          ],
          specifications: {
            '屏幕尺寸': '1.3英寸',
            '屏幕类型': 'AMOLED',
            '电池容量': '340mAh',
            '防水等级': '5ATM',
            '传感器': '光学心率传感器、气压计、陀螺仪、加速度计',
            '连接方式': '蓝牙5.0、NFC',
            '兼容性': 'Android 6.0+、iOS 10.0+'
          },
          stock: 99,
          rating: 4.8,
          reviewCount: 1243
        };
        
        setProduct(mockProduct);
        setSelectedColor(mockProduct.colors[0]);
        setSelectedSize(mockProduct.sizes[0]);
        setError('');
      } catch (err) {
        setError('获取商品详情失败，请稍后再试');
        console.error('Failed to fetch product detail:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetail();
  }, [id]);

  // 处理数量增减
  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity > 0 && newQuantity <= (product?.stock || 100)) {
      setQuantity(newQuantity);
    }
  };

  // 处理加入购物车
  const handleAddToCart = () => {
    if (!product) return;
    
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
      quantity: quantity,
      image: product.images[0]
    };
    
    // 这里应该是实际的加入购物车API调用
    console.log('加入购物车:', cartItem);
    
    // 显示成功提示
    alert('商品已成功加入购物车！');
  };

  // 处理立即购买
  const handleBuyNow = () => {
    if (!product) return;
    
    // 这里可以跳转到结算页面
    console.log('立即购买:', {
      ...product,
      selectedColor,
      selectedSize,
      quantity
    });
    
    alert('即将跳转到结算页面！');
  };

  // 处理返回
  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="detail-container">
        <div className="loading">加载中...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="detail-container">
        <div className="error">{error || '商品不存在'}</div>
        <button onClick={handleBack} className="back-button">返回</button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      {/* 返回按钮 */}
      <button onClick={handleBack} className="back-button">← 返回</button>

      {/* 商品信息主体 */}
      <div className="product-main">
        {/* 商品图片区域 */}
        <div className="product-images">
          <div className="main-image">
            <img src={product.images[0]} alt={product.name} />
          </div>
          {!isMobile && (
            <div className="thumbnail-images">
              {product.images.map((img, index) => (
                <div key={index} className="thumbnail">
                  <img src={img} alt={`${product.name} - 图片${index + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 商品信息区域 */}
        <div className="product-info">
          <div className="product-rating">
            <span className="rating">{product.rating}</span>
            <span className="review-count">({product.reviewCount}条评价)</span>
          </div>
          <h1 className="product-name">{product.name}</h1>
          <div className="product-price-container">
            <span className="product-price">¥{product.price.toLocaleString()}</span>
            <span className="original-price">¥{product.originalPrice.toLocaleString()}</span>
            <span className="discount">{product.discount}</span>
          </div>
          
          {/* 颜色选择 */}
          <div className="option-group">
            <label>颜色:</label>
            <div className="color-options">
              {product.colors.map((color) => (
                <button
                  key={color}
                  className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* 尺寸选择 */}
          <div className="option-group">
            <label>尺寸:</label>
            <div className="size-options">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* 数量选择 */}
          <div className="option-group">
            <label>数量:</label>
            <div className="quantity-selector">
              <button 
                className="quantity-btn decrease"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <input 
                type="number"
                value={quantity}
                min="1"
                max={product.stock}
                onChange={(e) => {
                  const newQty = parseInt(e.target.value) || 1;
                  setQuantity(Math.min(Math.max(1, newQty), product.stock));
                }}
                className="quantity-input"
              />
              <button 
                className="quantity-btn increase"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
            <span className="stock-info">库存: {product.stock}件</span>
          </div>

          {/* 操作按钮 */}
          <div className="action-buttons">
            <button onClick={handleAddToCart} className="add-to-cart">
              加入购物车
            </button>
            <button onClick={handleBuyNow} className="buy-now">
              立即购买
            </button>
          </div>

          {/* 服务保障 */}
          <div className="services">
            <div className="service-item">
              <span className="service-icon">🛡️</span>
              <span>正品保障</span>
            </div>
            <div className="service-item">
              <span className="service-icon">📦</span>
              <span>48小时发货</span>
            </div>
            <div className="service-item">
              <span className="service-icon">🔄</span>
              <span>7天无理由退换</span>
            </div>
          </div>
        </div>
      </div>

      {/* 商品详情标签页 */}
      <div className="detail-tabs">
        <div className="tabs-container">
          <button className="tab-button active">商品详情</button>
          <button className="tab-button">规格参数</button>
          <button className="tab-button">用户评价</button>
        </div>
      </div>

      {/* 商品详情内容 */}
      <div className="detail-content">
        <div className="product-description">
          <h3>商品介绍</h3>
          <p>{product.description}</p>
          
          <h4>产品特性</h4>
          <ul className="feature-list">
            {product.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          {/* 商品详情图片 */}
          <div className="detail-images">
            {product.images.map((img, index) => (
              <img key={index} src={img} alt={`${product.name} 详情图片${index + 1}`} />
            ))}
          </div>

          {/* 规格参数 */}
          <div className="specifications">
            <h3>规格参数</h3>
            <table className="spec-table">
              <tbody>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <tr key={key}>
                    <td className="spec-key">{key}</td>
                    <td className="spec-value">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
import { useState, useEffect } from 'react';
import { useLocation, Link, Outlet } from 'react-router-dom';
import './Layout.css';

function Layout({ isLoggedIn, user, onLogout }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

  // 监听窗口大小变化
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      // 当窗口变宽时关闭移动菜单
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 检查当前路径是否为登录或注册页面
  const isAuthPage = ['/login', '/register'].includes(location.pathname);
  
  // 是否为PC端视图
  const isDesktop = windowWidth >= 1024;

  // 导航链接配置
  const navLinks = [
    { path: '/', label: '首页' },
    { path: '/store', label: '商场' },
    { path: '/life', label: '生活' }
  ];

  // 切换移动菜单
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="layout-container">
      {/* 非登录/注册页面显示导航栏 */}
      {!isAuthPage && (
        <header className="navbar">
          <div className="navbar-brand">
            <Link to="/">我的应用</Link>
          </div>
          
          <div className="navbar-user">
            {isLoggedIn ? (
              <div className="user-info">
                <span className="username">欢迎, {user?.name || '用户'}</span>
                <button className="logout-btn" onClick={onLogout}>退出</button>
              </div>
            ) : (
              <Link to="/login" className="login-btn">登录</Link>
            )}
          </div>
          
          {/* 桌面版导航 - 仅在PC端显示 */}
          {isDesktop && (
            <nav className="navbar-desktop">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}

          {/* 移动端汉堡菜单按钮 - 仅在移动端显示 */}
          {!isDesktop && (
            <div className="hamburger-menu">
              <button 
                className="menu-button" 
                onClick={toggleMenu}
                aria-label="切换菜单"
              >
                <span className="menu-icon">☰</span>
              </button>
            </div>
          )}
        </header>
      )}

      {/* 移动端菜单 - 独立于导航栏，覆盖在页面上 */}
      {!isAuthPage && !isDesktop && isMenuOpen && (
        <div className="mobile-menu-container">
          <div className="mobile-menu-overlay" onClick={toggleMenu}></div>
          <div className="mobile-menu">
            <div className="mobile-menu-header">
              <h2>菜单</h2>
              <button className="close-button" onClick={toggleMenu} aria-label="关闭菜单">
                ✕
              </button>
            </div>
            <MobileNavLinks 
              links={navLinks} 
              activePath={location.pathname} 
              onLinkClick={toggleMenu}
            />
          </div>
        </div>
      )}

      {/* 主要内容区域 - PC端和移动端布局差异化 */}
      <main className="main-content">
        {/* PC端布局 - 包含侧边栏 */}
        {isDesktop ? (
          <div className="desktop-layout">
            <aside className="sidebar">
              <div className="sidebar-section">
                <h3>快速链接</h3>
                <ul className="sidebar-links">
                  {navLinks.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className={`sidebar-link ${location.pathname === link.path ? 'active' : ''}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="sidebar-section">
                <h3>热门推荐</h3>
                <div className="sidebar-featured">
                  <p>精选内容展示区域</p>
                </div>
              </div>
            </aside>
            
            <div className="content-wrapper">
              <Outlet />
            </div>
          </div>
        ) : (
          // 移动端布局 - 单列内容
          <div className="mobile-layout">
            <Outlet />
          </div>
        )}
      </main>

      {/* 页脚 */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2024 我的应用. 保留所有权利.</p>
        </div>
      </footer>
    </div>
  );
}

// 移动端导航组件
function MobileNavLinks({ links, activePath, onLinkClick }) {
  return (
    <nav className="mobile-nav">
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`mobile-nav-link ${activePath === link.path ? 'active' : ''}`}
          onClick={onLinkClick}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export default Layout;
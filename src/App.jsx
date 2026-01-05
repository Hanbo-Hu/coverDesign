import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './components/pages/LoginPage';
import RegisterPage from './components/pages/RegisterPage';
import HomePage from './components/pages/HomePage';
import DetailPage from './components/pages/DetailPage';
import StorePage from './components/pages/StorePage';
import LifePage from './components/pages/LifePage';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // 模拟登录功能
  const handleLogin = (username, password) => {
    // 这里应该是实际的登录逻辑
    console.log('Login with:', username, password);
    setIsLoggedIn(true);
    setUser({ username });
    return true;
  };

  // 模拟注册功能
  const handleRegister = (username, email, password) => {
    // 这里应该是实际的注册逻辑
    console.log('Register with:', username, email, password);
    return true;
  };

  // 模拟登出功能
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {/* 不需要布局的页面 */}
        <Route 
          path="/login" 
          element={
            <LoginPage 
              onLogin={handleLogin} 
              isLoggedIn={isLoggedIn}
            />
          } 
        />
        <Route 
          path="/register" 
          element={<RegisterPage onRegister={handleRegister} />} 
        />
        
        {/* 需要布局的页面 */}
        <Route 
          path="/" 
          element={
            <Layout 
              isLoggedIn={isLoggedIn} 
              user={user} 
              onLogout={handleLogout} 
            >
              <HomePage />
            </Layout>
          } 
        />
        <Route 
          path="/detail/:id" 
          element={
            <Layout 
              isLoggedIn={isLoggedIn} 
              user={user} 
              onLogout={handleLogout} 
            >
              <DetailPage />
            </Layout>
          } 
        />
        <Route 
          path="/store" 
          element={
            <Layout 
              isLoggedIn={isLoggedIn} 
              user={user} 
              onLogout={handleLogout} 
            >
              <StorePage />
            </Layout>
          } 
        />
        <Route 
          path="/life" 
          element={
            <Layout 
              isLoggedIn={isLoggedIn} 
              user={user} 
              onLogout={handleLogout} 
            >
              <LifePage />
            </Layout>
          } 
        />
        
        {/* 未匹配路由重定向到首页 */}
        <Route 
          path="*" 
          element={
            <Layout 
              isLoggedIn={isLoggedIn} 
              user={user} 
              onLogout={handleLogout} 
            >
              <HomePage />
            </Layout>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;

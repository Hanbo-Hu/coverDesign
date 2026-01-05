const HomePage = () => {
  return (
    <div style={{ padding: '20px', width: '100%',height: '100%',}}>
      <h1>欢迎使用代码编辑器</h1>
      <p>这是一个基于 React 和 Monaco Editor 的代码差异比较工具。</p>
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h2>功能特性</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>代码差异可视化比较</li>
          <li>支持多种编程语言</li>
          <li>深色主题</li>
          <li>可折叠未修改区域</li>
        </ul>
      </div>
      <p style={{ marginTop: '30px' }}>请使用顶部导航栏切换到编辑器页面开始使用。</p>
    </div>
  );
};

export default HomePage;
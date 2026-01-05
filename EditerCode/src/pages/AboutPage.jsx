const AboutPage = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>关于应用</h1>
      <p>这是一个代码差异比较工具，使用以下技术构建：</p>
      <ul style={{ lineHeight: '1.8', marginTop: '20px' }}>
        <li>React 19</li>
        <li>React Router</li>
        <li>Monaco Editor (VS Code 的编辑器核心)</li>
        <li>Vite</li>
      </ul>
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h2>使用说明</h2>
        <p>在编辑器页面，您可以查看代码之间的差异。左侧显示原始代码，右侧显示修改后的代码。红色表示删除的内容，绿色表示新增的内容。</p>
      </div>
    </div>
  );
};

export default AboutPage;
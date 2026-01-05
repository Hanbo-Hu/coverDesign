import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 获取当前文件的目录
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// MIME类型映射
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.jsx': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

// 创建HTTP服务器
const server = http.createServer((req, res) => {
  console.log(`Request for ${req.url}`);
  
  // 处理根路径，返回index.html
  let filePath = req.url === '/' ? '/index.html' : req.url;
  
  // 构建完整文件路径
  let fullPath = path.join(__dirname, filePath);
  
  // 检查文件是否存在
  fs.exists(fullPath, (exists) => {
    if (exists) {
      // 读取文件
      fs.readFile(fullPath, (err, content) => {
        if (err) {
          res.writeHead(500);
          res.end(`Server Error: ${err.code}`);
        } else {
          // 获取文件扩展名
          const extname = path.extname(fullPath);
          // 设置MIME类型
          const contentType = mimeTypes[extname] || 'application/octet-stream';
          
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(content, 'utf-8');
        }
      });
    } else {
      // 如果文件不存在，尝试在src目录查找
      const srcPath = path.join(__dirname, 'src', filePath);
      fs.exists(srcPath, (srcExists) => {
        if (srcExists) {
          fs.readFile(srcPath, (err, content) => {
            if (err) {
              res.writeHead(500);
              res.end(`Server Error: ${err.code}`);
            } else {
              const extname = path.extname(srcPath);
              const contentType = mimeTypes[extname] || 'application/octet-stream';
              
              res.writeHead(200, { 'Content-Type': contentType });
              res.end(content, 'utf-8');
            }
          });
        } else {
          res.writeHead(404);
          res.end('File not found');
        }
      });
    }
  });
});

// 服务器端口
const PORT = 3000;

// 启动服务器
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log('这是一个简单的静态文件服务器，无法处理React的动态特性。');
  console.log('要完整运行项目，需要在npm环境中执行npm install和npm run dev。');
});
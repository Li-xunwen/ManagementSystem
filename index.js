const express = require('express');
const path = require('path');
const app = express();
const port = 80;

// 托管静态资源（如果需要访问 styles、imge 等目录）
app.use(express.static(__dirname));

// 主页返回 src/main.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

app.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
});
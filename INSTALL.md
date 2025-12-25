# 安装指南

## 快速开始

### 1. 后端设置

```bash
# 进入后端目录
cd backend

# 创建虚拟环境
python -m venv venv

# 激活虚拟环境
# macOS/Linux:
source venv/bin/activate
# Windows:
# venv\Scripts\activate

# 安装依赖
pip install -r requirements.txt

# 创建环境变量文件
cat > .env << EOF
# OpenAI配置（可选）
OPENAI_API_KEY=your_openai_api_key_here

# HuggingFace配置（可选）
HUGGINGFACE_API_KEY=your_huggingface_api_key_here

# 模型配置
OPENAI_MODEL=gpt-3.5-turbo
HUGGINGFACE_MODEL=facebook/bart-large-cnn
EOF

# 创建必要的目录
mkdir -p uploads output

# 运行后端
python main.py
```

后端将在 http://localhost:8000 启动

### 2. 前端设置

打开新的终端窗口：

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 运行开发服务器
npm run dev
```

前端将在 http://localhost:3000 启动

### 3. 访问应用

- 前端应用: http://localhost:3000
- 后端API: http://localhost:8000
- API文档: http://localhost:8000/docs

## 一键启动脚本

使用提供的启动脚本同时启动前后端：

```bash
# 给脚本添加执行权限
chmod +x start.sh backend/run.sh frontend/run.sh

# 运行启动脚本
./start.sh
```

按 Ctrl+C 停止所有服务。

## 环境变量配置

### 后端环境变量 (.env)

在 `backend/.env` 文件中配置：

```env
# OpenAI API配置
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-3.5-turbo

# HuggingFace API配置
HUGGINGFACE_API_KEY=hf_your-key-here
HUGGINGFACE_MODEL=facebook/bart-large-cnn
```

**注意**: 
- 如果不使用AI增强功能，可以不配置API密钥
- API密钥仅在使用相应的模型提供商时需要

## 依赖说明

### 后端依赖

主要依赖包：
- `fastapi`: Web框架
- `uvicorn`: ASGI服务器
- `pymupdf`: PDF处理（PyMuPDF）
- `pypdf`: PDF读取
- `unstructured`: 多格式文档处理
- `openai`: OpenAI API客户端
- `transformers`: HuggingFace模型库
- `torch`: PyTorch（transformers依赖）

### 前端依赖

主要依赖包：
- `react`: UI框架
- `react-router-dom`: 路由管理
- `axios`: HTTP客户端
- `vite`: 构建工具
- `tailwindcss`: CSS框架

## 故障排除

### 后端问题

1. **导入错误**
   ```bash
   # 确保虚拟环境已激活
   source venv/bin/activate  # macOS/Linux
   # 或
   venv\Scripts\activate  # Windows
   
   # 重新安装依赖
   pip install -r requirements.txt
   ```

2. **端口占用**
   ```bash
   # 修改 main.py 中的端口
   uvicorn.run(app, host="0.0.0.0", port=8001)  # 改为其他端口
   ```

3. **PyMuPDF安装失败**
   ```bash
   # macOS用户可能需要先安装
   brew install mupdf
   
   # 或使用PyPI
   pip install --upgrade pymupdf
   ```

### 前端问题

1. **依赖安装失败**
   ```bash
   # 清除缓存重新安装
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **端口占用**
   ```bash
   # 修改 vite.config.js 中的端口
   server: {
     port: 3001,  // 改为其他端口
   }
   ```

3. **API连接失败**
   - 确保后端服务正在运行
   - 检查 `vite.config.js` 中的代理配置
   - 查看浏览器控制台的错误信息

## 开发工具推荐

- **后端开发**: PyCharm, VS Code with Python extension
- **前端开发**: VS Code with React extensions
- **API测试**: Postman, Thunder Client
- **Git客户端**: GitHub Desktop, GitKraken

## 生产部署

### 后端部署

```bash
# 使用 Gunicorn (推荐用于生产)
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000

# 或使用 Uvicorn
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### 前端部署

```bash
cd frontend

# 构建生产版本
npm run build

# 构建产物在 dist/ 目录
# 可以使用 nginx、Apache 等服务器部署
```

### Docker部署（可选）

创建 `Dockerfile` 和 `docker-compose.yml` 进行容器化部署。

## 更多帮助

- 查看 [README.md](README.md) 了解功能详情
- 访问 http://localhost:8000/docs 查看API文档
- 提交问题到 GitHub Issues


# 快速启动指南

## 🚀 5分钟快速开始

### 第一步：安装后端依赖

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

### 第二步：安装前端依赖

```bash
cd frontend
npm install
cd ..
```

### 第三步：启动应用

**方式一：使用一键启动脚本（推荐）**

```bash
chmod +x start.sh backend/run.sh frontend/run.sh
./start.sh
```

**方式二：手动启动**

终端1 - 启动后端：
```bash
cd backend
source venv/bin/activate
python main.py
```

终端2 - 启动前端：
```bash
cd frontend
npm run dev
```

### 第四步：访问应用

打开浏览器访问：
- **前端应用**: http://localhost:3000
- **API文档**: http://localhost:8000/docs

## 📖 基本使用流程

### 1. 加载文档

1. 点击左侧"文档加载"
2. 选择加载器（推荐 PyMuPDF）
3. 上传PDF或其他文档
4. 查看加载结果

### 2. 分块处理

1. 点击"文档分块"
2. 输入刚才上传的文件名（如：example.pdf）
3. 选择分块策略（推荐"固定大小"）
4. 调整参数后点击"开始分块"

### 3. 深度解析

1. 点击"文档解析"
2. 输入文件名
3. 选择解析模式和AI提供商
4. 查看解析结果

## ⚙️ 可选配置

### 启用AI功能

在 `backend` 目录创建 `.env` 文件：

```bash
cd backend
cat > .env << EOF
OPENAI_API_KEY=your-key-here
HUGGINGFACE_API_KEY=your-key-here
EOF
```

**注意**: 不配置API密钥也可以使用基础功能！

## 🎯 示例工作流

```bash
# 1. 准备测试文档
# 将 PDF 文件准备好（如：test.pdf）

# 2. 加载文档
# 在前端上传 test.pdf，使用 PyMuPDF 加载器

# 3. 分块处理
# 输入文件名：test.pdf
# 选择策略：fixed
# 块大小：500
# 重叠：50

# 4. 解析文档
# 输入文件名：test.pdf
# 解析模式：full
# 模型：openai
# 提取表格：✓

# 5. 查看结果
# 所有结果保存在 backend/output/ 目录
```

## 🔍 测试API

使用curl测试后端API：

```bash
# 测试健康检查
curl http://localhost:8000/

# 上传文档
curl -X POST http://localhost:8000/api/load \
  -F "file=@/path/to/your/file.pdf" \
  -F "loader_type=pymupdf"

# 获取文件列表
curl http://localhost:8000/api/files
```

## 📊 目录结构

```
rag-load-chunk-parse/
├── backend/
│   ├── uploads/          # 上传的文件
│   ├── output/           # 处理结果（JSON）
│   ├── services/         # 核心服务
│   └── main.py          # API入口
│
└── frontend/
    └── src/
        ├── pages/       # 三个主要页面
        └── components/  # UI组件
```

## ❓ 常见问题

**Q: 安装依赖失败？**
- 确保 Python 3.9+ 和 Node.js 18+ 已安装
- 尝试使用 `pip install --upgrade pip`
- 前端可尝试 `npm cache clean --force`

**Q: 后端启动失败？**
- 检查虚拟环境是否激活
- 确保8000端口未被占用
- 查看错误信息并安装缺失的依赖

**Q: 前端无法连接后端？**
- 确保后端正在运行
- 检查防火墙设置
- 查看浏览器控制台的错误信息

**Q: 处理结果在哪里？**
- 所有结果保存在 `backend/output/` 目录
- 文件格式：`文档名_操作_时间戳.json`

## 📚 进一步学习

- 详细文档：查看 [README.md](README.md)
- 安装指南：查看 [INSTALL.md](INSTALL.md)
- API文档：http://localhost:8000/docs

## 🎉 开始使用

现在您已经准备好了！开始上传和处理您的文档吧。

有问题？查看完整文档或提交 Issue。


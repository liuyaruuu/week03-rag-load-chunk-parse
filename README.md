# RAG 文档处理系统

一个强大的文档处理系统，支持文档加载、智能分块和深度解析。

## 功能特性

### 📄 文档加载 (LoadFile)
- **多种加载器支持**
  - PyMuPDF：快速、准确的PDF解析
  - PyPDF：纯Python实现的PDF解析
  - Unstructured：支持多种文档格式（PDF、DOCX、TXT、PPTX等）
- **文件上传与管理**
- **文档预览功能**
- **元数据提取**

### 📊 文档分块 (ChunkFile)
- **多种分块策略**
  - 固定大小分块：按固定字符数分割
  - 语义分块：基于句子边界的智能分割
  - 递归分块：多层次的文本分割
- **可配置参数**
  - 块大小（100-2000字符）
  - 重叠大小（0-500字符）
- **分块预览与管理**

### 🔍 文档解析 (ParseFile)
- **多种解析模式**
  - 全文解析：解析整个文档
  - 分页解析：按页面分别处理
  - 按标题解析：基于文档结构分段
- **AI模型集成**
  - OpenAI GPT系列
  - HuggingFace Transformers
- **表格提取**：自动识别和提取表格数据
- **文本清理与格式化**

## 技术栈

### 前端
- **React 18**: 现代化的UI框架
- **Vite**: 快速的开发构建工具
- **TailwindCSS**: 实用优先的CSS框架
- **React Router**: 单页应用路由管理
- **Axios**: HTTP客户端

### 后端
- **FastAPI**: 高性能的Python Web框架
- **PyMuPDF**: PDF处理库
- **PyPDF**: PDF读取库
- **Unstructured**: 多格式文档处理
- **OpenAI**: AI模型API
- **Transformers**: HuggingFace模型库

## 项目结构

```
rag-load-chunk-parse/
├── frontend/                 # 前端项目
│   ├── src/
│   │   ├── components/      # React组件
│   │   │   ├── Layout.jsx   # 主布局
│   │   │   └── PageLayout.jsx  # 页面布局
│   │   ├── pages/           # 页面组件
│   │   │   ├── Home.jsx     # 首页
│   │   │   ├── LoadFile.jsx # 文档加载
│   │   │   ├── ChunkFile.jsx # 文档分块
│   │   │   └── ParseFile.jsx # 文档解析
│   │   ├── utils/           # 工具函数
│   │   │   └── api.js       # API调用
│   │   ├── hooks/           # 自定义Hooks
│   │   │   └── useAsync.js  # 异步处理Hook
│   │   ├── App.jsx          # 应用入口
│   │   ├── main.jsx         # 主文件
│   │   └── index.css        # 全局样式
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                  # 后端项目
│   ├── services/            # 服务模块
│   │   ├── loading_service.py   # 加载服务
│   │   ├── chunking_service.py  # 分块服务
│   │   └── parsing_service.py   # 解析服务
│   ├── main.py              # FastAPI应用
│   ├── config.py            # 配置管理
│   ├── requirements.txt     # Python依赖
│   └── .env.example         # 环境变量示例
│
├── .gitignore
└── README.md
```

## 安装与运行

### 前置要求
- Node.js 18+ 和 npm
- Python 3.9+
- pip

### 后端安装

1. 进入后端目录：
```bash
cd backend
```

2. 创建虚拟环境：
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

3. 安装依赖：
```bash
pip install -r requirements.txt
```

4. 配置环境变量：
```bash
cp .env.example .env
# 编辑 .env 文件，添加你的API密钥
```

5. 运行后端服务：
```bash
python main.py
```

后端服务将在 `http://localhost:8000` 启动

### 前端安装

1. 进入前端目录：
```bash
cd frontend
```

2. 安装依赖：
```bash
npm install
```

3. 运行开发服务器：
```bash
npm run dev
```

前端应用将在 `http://localhost:3000` 启动

## 使用指南

### 1. 文档加载

1. 点击左侧导航栏的"文档加载"
2. 选择加载器类型（PyMuPDF、PyPDF 或 Unstructured）
3. 上传文档文件（支持PDF、DOCX、TXT等）
4. 点击"上传并加载"
5. 查看右侧的文档预览和信息

### 2. 文档分块

1. 点击左侧导航栏的"文档分块"
2. 从下拉列表中选择已加载的文档（自动显示所有已加载的文档）
3. 选择分块策略（固定大小、语义分块或递归分块）
4. 调整块大小和重叠大小参数
5. 点击"开始分块"
6. 查看分块结果和预览

> 💡 **提示**: 系统会自动显示所有已加载的文档供选择，无需手动输入文件名

### 3. 文档解析

1. 点击左侧导航栏的"文档解析"
2. 从下拉列表中选择已加载的文档（自动显示所有已加载的文档）
3. 选择解析模式（全文、分页或按标题）
4. 选择AI模型提供商（OpenAI或HuggingFace）
5. 选择是否提取表格
6. 点击"开始解析"
7. 查看解析结果和提取的表格

> 💡 **提示**: 系统会自动显示所有已加载的文档供选择，无需手动输入文件名

## API文档

启动后端服务后，访问以下地址查看自动生成的API文档：

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### 主要API端点

- `POST /api/load`: 上传并加载文档
- `POST /api/chunk`: 文档分块处理
- `POST /api/parse`: 文档解析处理
- `GET /api/loaded-documents`: 获取已加载的文档列表（用于分块和解析页面的下拉选择）
- `GET /api/files`: 获取所有已处理文件列表
- `GET /api/files/{filename}`: 获取指定文件内容

## 输出文件

所有处理结果都保存在 `backend/output/` 目录下，文件命名格式：

- 加载结果: `{文档名}_load_{时间戳}.json`
- 分块结果: `{文档名}_chunk_{时间戳}.json`
- 解析结果: `{文档名}_parse_{时间戳}.json`

## 配置说明

### 后端配置 (backend/config.py)

```python
# API配置
API_V1_STR = "/api"
PROJECT_NAME = "RAG Document Processing System"

# 文件上传配置
UPLOAD_DIR = "uploads"
OUTPUT_DIR = "output"
MAX_UPLOAD_SIZE = 100 * 1024 * 1024  # 100MB

# OpenAI配置
OPENAI_API_KEY = "your_key_here"
OPENAI_MODEL = "gpt-3.5-turbo"

# HuggingFace配置
HUGGINGFACE_API_KEY = "your_key_here"
HUGGINGFACE_MODEL = "facebook/bart-large-cnn"
```

### 前端代理配置 (frontend/vite.config.js)

前端开发服务器已配置代理，所有 `/api` 请求将转发到后端服务器。

## 开发指南

### 添加新的加载器

1. 在 `loading_service.py` 中添加新方法
2. 在 `load_document()` 方法中注册新加载器
3. 更新前端 `LoadFile.jsx` 的选择器选项

### 添加新的分块策略

1. 在 `chunking_service.py` 中实现新的分块方法
2. 在 `chunk_document()` 方法中添加策略分支
3. 更新前端 `ChunkFile.jsx` 的选择器选项

### 添加新的解析模式

1. 在 `parsing_service.py` 中实现新的解析方法
2. 在 `parse_document()` 方法中添加模式分支
3. 更新前端 `ParseFile.jsx` 的选择器选项

## 常见问题

### Q: 上传大文件时超时怎么办？
A: 修改 `frontend/src/utils/api.js` 中的 `timeout` 参数，增加超时时间。

### Q: 如何启用OpenAI或HuggingFace功能？
A: 在 `backend/.env` 文件中配置相应的API密钥。

### Q: 支持哪些文档格式？
A: 
- PyMuPDF/PyPDF: PDF
- Unstructured: PDF, DOCX, TXT, PPTX, XLSX等

### Q: 处理结果保存在哪里？
A: 所有结果保存在 `backend/output/` 目录，以JSON格式存储。

## 构建生产版本

### 前端构建

```bash
cd frontend
npm run build
```

构建产物将输出到 `frontend/dist/` 目录。

### 后端部署

使用 Gunicorn 或 Uvicorn 部署：

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

如有问题，请通过 GitHub Issues 联系。


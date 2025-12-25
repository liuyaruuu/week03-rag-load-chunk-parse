# 项目结构详解

## 📁 完整目录结构

```
rag-load-chunk-parse/
│
├── 📄 README.md                    # 项目主文档
├── 📄 INSTALL.md                   # 详细安装指南
├── 📄 QUICKSTART.md                # 快速启动指南
├── 📄 CONTRIBUTING.md              # 贡献指南
├── 📄 PROJECT_STRUCTURE.md         # 本文件
├── 🚀 start.sh                     # 一键启动脚本
├── 📝 .gitignore                   # Git忽略规则
│
├── 📂 backend/                     # 后端目录
│   ├── 📄 main.py                  # FastAPI应用入口
│   ├── 📄 config.py                # 配置管理
│   ├── 📄 requirements.txt         # Python依赖
│   ├── 📄 env_example.txt          # 环境变量示例
│   ├── 🚀 run.sh                   # 后端启动脚本
│   │
│   ├── 📂 services/                # 服务模块目录
│   │   ├── 📄 __init__.py
│   │   ├── 📄 loading_service.py   # 文档加载服务
│   │   ├── 📄 chunking_service.py  # 文档分块服务
│   │   └── 📄 parsing_service.py   # 文档解析服务
│   │
│   ├── 📂 uploads/                 # 上传文件目录（运行时创建）
│   ├── 📂 output/                  # 输出结果目录（运行时创建）
│   └── 📂 venv/                    # Python虚拟环境（需创建）
│
└── 📂 frontend/                    # 前端目录
    ├── 📄 package.json             # npm配置和依赖
    ├── 📄 vite.config.js           # Vite配置
    ├── 📄 tailwind.config.js       # TailwindCSS配置
    ├── 📄 postcss.config.js        # PostCSS配置
    ├── 📄 index.html               # HTML入口
    ├── 🚀 run.sh                   # 前端启动脚本
    │
    └── 📂 src/                     # 源代码目录
        ├── 📄 main.jsx             # React入口
        ├── 📄 App.jsx              # 应用组件
        ├── 📄 index.css            # 全局样式
        │
        ├── 📂 components/          # 可复用组件
        │   ├── 📄 Layout.jsx       # 主布局（导航栏）
        │   └── 📄 PageLayout.jsx   # 页面布局（左右分栏）
        │
        ├── 📂 pages/               # 页面组件
        │   ├── 📄 Home.jsx         # 首页
        │   ├── 📄 LoadFile.jsx     # 文档加载页
        │   ├── 📄 ChunkFile.jsx    # 文档分块页
        │   └── 📄 ParseFile.jsx    # 文档解析页
        │
        ├── 📂 utils/               # 工具函数
        │   └── 📄 api.js           # API调用封装
        │
        └── 📂 hooks/               # 自定义Hooks
            └── 📄 useAsync.js      # 异步处理Hook
```

## 🔍 核心文件说明

### 后端核心文件

#### `backend/main.py`
- FastAPI应用主文件
- 定义所有API端点
- 配置CORS中间件
- 初始化服务实例

**主要端点**：
- `POST /api/load` - 文档加载
- `POST /api/chunk` - 文档分块
- `POST /api/parse` - 文档解析
- `GET /api/files` - 获取文件列表
- `GET /api/files/{filename}` - 获取文件内容

#### `backend/services/loading_service.py`
文档加载服务，支持：
- ✅ PyMuPDF - 快速PDF解析
- ✅ PyPDF - 纯Python PDF处理
- ✅ Unstructured - 多格式支持

**主要方法**：
```python
load_document(file_path, loader_type)
_load_with_pymupdf(file_path)
_load_with_pypdf(file_path)
_load_with_unstructured(file_path)
```

#### `backend/services/chunking_service.py`
文档分块服务，支持：
- ✅ Fixed - 固定大小分块
- ✅ Semantic - 语义分块
- ✅ Recursive - 递归分块

**主要方法**：
```python
chunk_document(filename, strategy, chunk_size, chunk_overlap)
_chunk_fixed(text, chunk_size, chunk_overlap)
_chunk_semantic(text, chunk_size, chunk_overlap)
_chunk_recursive(text, chunk_size, chunk_overlap)
```

#### `backend/services/parsing_service.py`
文档解析服务，支持：
- ✅ Full - 全文解析
- ✅ Page - 分页解析
- ✅ Heading - 按标题解析
- ✅ Table - 表格提取

**主要方法**：
```python
parse_document(filename, parse_mode, model_provider, extract_tables)
_parse_full(loaded_data, model_provider)
_parse_by_page(loaded_data, model_provider)
_parse_by_heading(loaded_data, model_provider)
_extract_tables(loaded_data)
```

### 前端核心文件

#### `frontend/src/App.jsx`
应用根组件，配置路由：
- `/` - 首页
- `/load` - 文档加载
- `/chunk` - 文档分块
- `/parse` - 文档解析

#### `frontend/src/components/Layout.jsx`
主布局组件：
- 左侧导航栏（固定）
- 右侧内容区域
- 导航高亮显示
- 响应式设计

#### `frontend/src/components/PageLayout.jsx`
页面布局组件：
- 统一的页面结构
- 左侧控制面板（30-40%宽度）
- 右侧内容显示（60-70%宽度）
- Grid响应式布局

#### `frontend/src/pages/LoadFile.jsx`
文档加载页面：
- 文件上传表单
- 加载器选择
- 实时预览
- 错误处理

#### `frontend/src/pages/ChunkFile.jsx`
文档分块页面：
- 分块策略选择
- 参数调节（滑块）
- 块预览
- 统计信息

#### `frontend/src/pages/ParseFile.jsx`
文档解析页面：
- 解析模式选择
- AI模型选择
- 表格提取开关
- 结果展示

#### `frontend/src/utils/api.js`
API封装：
- Axios实例配置
- 请求/响应拦截器
- 统一错误处理
- API方法封装

#### `frontend/src/hooks/useAsync.js`
异步状态管理Hook：
- 加载状态（loading）
- 错误状态（error）
- 数据状态（data）
- 执行方法（execute）

## 🔄 数据流

### 1. 文档加载流程

```
用户上传文件
    ↓
前端 LoadFile.jsx
    ↓
API POST /api/load
    ↓
后端 main.py
    ↓
LoadingService.load_document()
    ↓
选择加载器（PyMuPDF/PyPDF/Unstructured）
    ↓
提取文档内容和元数据
    ↓
保存到 output/文档名_load_时间戳.json
    ↓
返回结果到前端
    ↓
显示预览
```

### 2. 文档分块流程

```
用户输入文件名和参数
    ↓
前端 ChunkFile.jsx
    ↓
API POST /api/chunk
    ↓
后端 main.py
    ↓
ChunkingService.chunk_document()
    ↓
查找对应的加载文件
    ↓
根据策略进行分块
    ↓
保存到 output/文档名_chunk_时间戳.json
    ↓
返回分块结果
    ↓
显示块预览和统计
```

### 3. 文档解析流程

```
用户输入文件名和解析参数
    ↓
前端 ParseFile.jsx
    ↓
API POST /api/parse
    ↓
后端 main.py
    ↓
ParsingService.parse_document()
    ↓
查找对应的加载文件
    ↓
根据模式进行解析
    ↓
可选：使用AI增强
    ↓
可选：提取表格
    ↓
保存到 output/文档名_parse_时间戳.json
    ↓
返回解析结果
    ↓
显示内容和表格
```

## 🎨 UI组件层次

```
App (路由根)
  └── Layout (主布局)
      ├── 左侧导航栏
      │   ├── Logo和标题
      │   └── 导航菜单
      │       ├── 首页
      │       ├── 文档加载
      │       ├── 文档分块
      │       └── 文档解析
      │
      └── 右侧内容区
          └── 页面组件
              ├── Home (首页)
              │   ├── 功能卡片
              │   └── 技术栈展示
              │
              ├── LoadFile (加载页)
              │   └── PageLayout
              │       ├── 控制面板
              │       │   ├── 加载器选择
              │       │   └── 文件上传
              │       └── 内容显示
              │           └── 文档预览
              │
              ├── ChunkFile (分块页)
              │   └── PageLayout
              │       ├── 控制面板
              │       │   ├── 策略选择
              │       │   └── 参数调节
              │       └── 内容显示
              │           └── 块预览
              │
              └── ParseFile (解析页)
                  └── PageLayout
                      ├── 控制面板
                      │   ├── 模式选择
                      │   └── AI设置
                      └── 内容显示
                          ├── 解析结果
                          └── 表格展示
```

## 🔧 配置文件说明

### 后端配置

**`requirements.txt`** - Python依赖
- Web框架：fastapi, uvicorn
- 文档处理：pymupdf, pypdf, unstructured
- AI：openai, transformers, torch
- 其他：pydantic, python-multipart

**`config.py`** - 应用配置
- API设置
- CORS配置
- 文件路径
- AI模型配置

**`.env`** - 环境变量（需创建）
- OPENAI_API_KEY
- HUGGINGFACE_API_KEY

### 前端配置

**`package.json`** - npm配置
- 依赖管理
- 脚本命令
- 项目元信息

**`vite.config.js`** - Vite配置
- 开发服务器
- 代理设置
- 构建选项

**`tailwind.config.js`** - TailwindCSS配置
- 主题定制
- 颜色系统
- 扩展配置

## 📊 数据格式

### 加载结果格式

```json
{
  "filename": "example.pdf",
  "pages": 10,
  "content": "全文内容...",
  "pages_content": [
    {"page": 1, "content": "第一页内容..."},
    {"page": 2, "content": "第二页内容..."}
  ],
  "metadata": {
    "author": "作者",
    "title": "标题",
    "subject": "主题"
  },
  "output_file": "example_load_20231225_120000.json",
  "timestamp": "20231225_120000",
  "loader_type": "pymupdf"
}
```

### 分块结果格式

```json
{
  "filename": "example.pdf",
  "strategy": "fixed",
  "chunk_size": 500,
  "chunk_overlap": 50,
  "num_chunks": 20,
  "chunks": [
    "第一块内容...",
    "第二块内容..."
  ],
  "output_file": "example_chunk_20231225_120100.json",
  "timestamp": "20231225_120100"
}
```

### 解析结果格式

```json
{
  "filename": "example.pdf",
  "parse_mode": "full",
  "model_provider": "openai",
  "extract_tables": true,
  "parsed_content": "解析后的内容...",
  "tables": [
    [
      ["列1", "列2", "列3"],
      ["数据1", "数据2", "数据3"]
    ]
  ],
  "num_tables": 1,
  "output_file": "example_parse_20231225_120200.json",
  "timestamp": "20231225_120200"
}
```

## 🚀 扩展指南

### 添加新的加载器

1. 在 `loading_service.py` 添加方法
2. 更新 `load_document()` 的条件判断
3. 在前端添加选项

### 添加新的分块策略

1. 在 `chunking_service.py` 添加方法
2. 更新 `chunk_document()` 的条件判断
3. 在前端添加选项

### 添加新页面

1. 在 `frontend/src/pages/` 创建组件
2. 在 `App.jsx` 添加路由
3. 在 `Layout.jsx` 添加导航项
4. 创建对应的API端点

## 📚 相关文档

- [README.md](README.md) - 项目概述
- [INSTALL.md](INSTALL.md) - 安装指南
- [QUICKSTART.md](QUICKSTART.md) - 快速开始
- [CONTRIBUTING.md](CONTRIBUTING.md) - 贡献指南


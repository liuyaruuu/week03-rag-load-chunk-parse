# 更新日志

## [v1.1.0] - 2024-12-25

### ✨ 新增功能

#### 文档选择下拉框
- **文档分块页面**: 添加了下拉选择框，自动显示所有已加载的文档
- **文档解析页面**: 添加了下拉选择框，自动显示所有已加载的文档
- **自动加载**: 页面加载时自动获取可用文档列表
- **智能提示**: 如果没有已加载的文档，会提示用户先去加载文档

### 🔧 改进

#### 用户体验优化
- ✅ 无需手动输入文件名，从下拉列表选择更方便
- ✅ 显示文档详细信息（加载器类型、页数）
- ✅ 自动选择第一个文档作为默认值
- ✅ 实时显示可用文档数量
- ✅ 友好的加载状态提示

#### API 新增
- 新增 `GET /api/loaded-documents` 端点
  - 返回所有已加载的文档列表
  - 包含文档名、加载器类型、页数、时间戳等信息
  - 按时间倒序排列（最新的在前）

### 📝 技术实现

#### 后端改动
- `backend/main.py`: 新增 `get_loaded_documents()` API端点
  - 筛选出 `_load_` 类型的JSON文件
  - 解析文件内容提取元数据
  - 按时间戳排序返回

#### 前端改动
- `frontend/src/utils/api.js`: 新增 `getLoadedDocuments()` API调用方法
- `frontend/src/pages/ChunkFile.jsx`:
  - 导入 `useEffect` hook
  - 添加文档列表状态管理
  - 替换文本输入为下拉选择
  - 页面加载时自动获取文档列表
  
- `frontend/src/pages/ParseFile.jsx`:
  - 导入 `useEffect` hook
  - 添加文档列表状态管理
  - 替换文本输入为下拉选择
  - 页面加载时自动获取文档列表

### 📖 文档更新
- `README.md`: 更新使用指南，说明新的下拉选择功能
- 添加了新增API端点的说明
- 添加了使用提示

### 🎯 影响范围

**受影响的文件**:
- ✏️ `backend/main.py` (新增端点)
- ✏️ `frontend/src/utils/api.js` (新增API方法)
- ✏️ `frontend/src/pages/ChunkFile.jsx` (UI改进)
- ✏️ `frontend/src/pages/ParseFile.jsx` (UI改进)
- ✏️ `README.md` (文档更新)

**兼容性**: 
- ✅ 向后兼容
- ✅ 不影响现有功能
- ✅ 纯新增功能

---

## [v1.0.0] - 2024-12-25

### 🎉 初始版本

#### 核心功能
- ✅ 文档加载模块（PyMuPDF、PyPDF、Unstructured）
- ✅ 文档分块模块（固定大小、语义分块、递归分块）
- ✅ 文档解析模块（全文、分页、按标题解析 + 表格提取）

#### 技术栈
- **前端**: React 18 + Vite + TailwindCSS
- **后端**: FastAPI + Python 3.9+

#### 文档系统
- README.md - 完整说明
- INSTALL.md - 安装指南
- QUICKSTART.md - 快速开始
- CONTRIBUTING.md - 贡献指南
- PROJECT_STRUCTURE.md - 架构说明
- PROJECT_SUMMARY.md - 项目总览
- CHECKLIST.md - 功能清单

---

## 版本说明

### 版本号规则
遵循语义化版本规范 (Semantic Versioning):
- **主版本号 (Major)**: 不兼容的API更改
- **次版本号 (Minor)**: 向后兼容的功能添加
- **修订号 (Patch)**: 向后兼容的bug修复

### 更新类型图标
- ✨ 新增功能
- 🔧 改进优化
- 🐛 Bug修复
- 📝 文档更新
- 🎨 UI/样式改进
- ⚡ 性能优化
- 🔒 安全更新
- 🗑️ 删除功能


# 贡献指南

感谢您对 RAG 文档处理系统的关注！

## 如何贡献

### 报告问题

如果您发现了bug或有功能建议：

1. 检查 [Issues](https://github.com/your-repo/issues) 确认问题是否已存在
2. 创建新 Issue，详细描述问题或建议
3. 包含复现步骤、错误信息、环境信息等

### 提交代码

1. **Fork 项目**
   ```bash
   # Fork 后克隆到本地
   git clone https://github.com/your-username/rag-load-chunk-parse.git
   cd rag-load-chunk-parse
   ```

2. **创建分支**
   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/your-bug-fix
   ```

3. **开发与测试**
   - 遵循现有代码风格
   - 添加必要的注释
   - 测试您的更改

4. **提交更改**
   ```bash
   git add .
   git commit -m "描述您的更改"
   ```

5. **推送并创建 Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

## 代码规范

### Python (后端)

- 遵循 PEP 8 规范
- 使用类型注解
- 添加文档字符串

```python
def chunk_document(
    self,
    filename: str,
    strategy: str = "fixed",
    chunk_size: int = 500
) -> Dict[str, Any]:
    """
    分块文档
    
    Args:
        filename: 文档文件名
        strategy: 分块策略
        chunk_size: 块大小
    
    Returns:
        包含分块结果的字典
    """
    pass
```

### JavaScript (前端)

- 使用 ES6+ 语法
- 遵循 React 最佳实践
- 使用函数式组件和 Hooks

```javascript
const MyComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState(initialValue)
  
  useEffect(() => {
    // 副作用逻辑
  }, [dependencies])
  
  return <div>Component content</div>
}
```

## 项目结构

### 添加新功能

1. **新的加载器**
   - 在 `backend/services/loading_service.py` 添加方法
   - 更新 `frontend/src/pages/LoadFile.jsx`

2. **新的分块策略**
   - 在 `backend/services/chunking_service.py` 添加方法
   - 更新 `frontend/src/pages/ChunkFile.jsx`

3. **新的解析模式**
   - 在 `backend/services/parsing_service.py` 添加方法
   - 更新 `frontend/src/pages/ParseFile.jsx`

## 测试

### 后端测试

```bash
# 安装测试依赖
pip install pytest pytest-asyncio

# 运行测试
pytest
```

### 前端测试

```bash
# 安装测试依赖
npm install --save-dev @testing-library/react @testing-library/jest-dom

# 运行测试
npm test
```

## 文档

- 更新 README.md（如有重大更改）
- 添加必要的代码注释
- 更新 API 文档字符串

## 版本发布

遵循语义化版本规范：

- **MAJOR**: 不兼容的API更改
- **MINOR**: 向后兼容的功能添加
- **PATCH**: 向后兼容的bug修复

## 行为准则

- 尊重所有贡献者
- 提供建设性的反馈
- 专注于对项目最有利的事情

## 许可证

提交代码即表示您同意代码使用 MIT License。

## 联系方式

有问题？欢迎通过以下方式联系：

- 创建 GitHub Issue
- 发送邮件到项目维护者

感谢您的贡献！🎉


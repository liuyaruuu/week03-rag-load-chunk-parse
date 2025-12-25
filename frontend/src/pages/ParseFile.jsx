import React, { useState, useEffect } from 'react'
import PageLayout from '../components/PageLayout'
import { parseFile, getLoadedDocuments } from '../utils/api'
import { useAsync } from '../hooks/useAsync'

const ParseFile = () => {
  const [filename, setFilename] = useState('')
  const [loadedDocs, setLoadedDocs] = useState([])
  const [loadingDocs, setLoadingDocs] = useState(false)
  const [parseMode, setParseMode] = useState('full')
  const [extractTables, setExtractTables] = useState(true)
  const [extractImages, setExtractImages] = useState(true)
  const { loading, error, data, execute } = useAsync()

  // 组件加载时获取已加载的文档列表
  useEffect(() => {
    const fetchLoadedDocuments = async () => {
      setLoadingDocs(true)
      try {
        const result = await getLoadedDocuments()
        setLoadedDocs(result.documents || [])
        // 如果有文档，默认选择第一个（使用JSON文件名）
        if (result.documents && result.documents.length > 0) {
          setFilename(result.documents[0].json_filename)
        }
      } catch (err) {
        console.error('获取文档列表失败:', err)
      } finally {
        setLoadingDocs(false)
      }
    }
    
    fetchLoadedDocuments()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!filename) {
      alert('请选择要解析的文档')
      return
    }

    try {
      await execute(() =>
        parseFile({
          filename,
          parse_mode: parseMode,
          extract_tables: extractTables,
          extract_images: extractImages,
        })
      )
      alert('文档解析成功！')
    } catch (err) {
      console.error('解析失败:', err)
    }
  }

  const controlPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">解析配置</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 文档选择 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            选择已加载的文档
          </label>
          {loadingDocs ? (
            <div className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500">
              正在加载文档列表...
            </div>
          ) : loadedDocs.length > 0 ? (
            <select
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {loadedDocs.map((doc, index) => (
                <option key={index} value={doc.json_filename}>
                  {doc.original_filename} ({doc.loader_type}, {doc.pages} 页)
                </option>
              ))}
            </select>
          ) : (
            <div className="w-full px-3 py-2 border border-gray-300 rounded-md bg-yellow-50 text-yellow-700">
              暂无已加载的文档，请先在"文档加载"页面上传文档
            </div>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {loadedDocs.length > 0 
              ? `已找到 ${loadedDocs.length} 个已加载的文档`
              : '请先加载文档后再进行解析'}
          </p>
        </div>

        {/* 解析模式 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            解析模式
          </label>
          <select
            value={parseMode}
            onChange={(e) => setParseMode(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="full">全文解析</option>
            <option value="page">分页解析</option>
            <option value="heading">按标题解析</option>
          </select>
          <p className="mt-1 text-xs text-gray-500">
            {parseMode === 'full' && '完整提取所有内容（文本、表格、图片）'}
            {parseMode === 'page' && '按页面单独提取（保留页面结构）'}
            {parseMode === 'heading' && '按文档结构层次提取（识别标题层级）'}
          </p>
        </div>

        {/* 提取选项 */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            提取内容
          </label>
          
          {/* 表格提取 */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="extractTables"
              checked={extractTables}
              onChange={(e) => setExtractTables(e.target.checked)}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label
              htmlFor="extractTables"
              className="ml-2 text-sm text-gray-700"
            >
              提取表格数据（自动识别并提取文档中的表格）
            </label>
          </div>
          
          {/* 图片提取 */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="extractImages"
              checked={extractImages}
              onChange={(e) => setExtractImages(e.target.checked)}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label
              htmlFor="extractImages"
              className="ml-2 text-sm text-gray-700"
            >
              提取图片信息（记录图片位置、尺寸等元数据）
            </label>
          </div>
        </div>

        {/* 提交按钮 */}
        <button
          type="submit"
          disabled={loading || !filename}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? '解析中...' : '开始解析'}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
    </div>
  )

  const content = (
    <div className="h-full">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">解析结果</h3>

      {loading && (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">正在解析文档...</p>
          </div>
        </div>
      )}

      {!loading && !data && (
        <div className="flex items-center justify-center h-64 text-gray-400">
          <div className="text-center">
            <p className="text-5xl mb-4">🔍</p>
            <p>配置参数并开始解析</p>
          </div>
        </div>
      )}

      {data && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <p className="text-green-800 font-medium">✓ 解析完成</p>
            <p className="text-sm text-green-600 mt-1">
              输出文件: {data.output_file}
            </p>
          </div>

          <div className="bg-gray-50 rounded-md p-4">
            <h4 className="font-semibold mb-2">解析信息</h4>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-600">解析模式:</dt>
                <dd className="font-medium">{data.parse_mode}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">模型提供商:</dt>
                <dd className="font-medium">{data.model_provider}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">提取表格:</dt>
                <dd className="font-medium">{data.extract_tables ? '是' : '否'}</dd>
              </div>
            </dl>
          </div>

          {data.parsed_content && (
            <div className="bg-white border rounded-md p-4 max-h-96 overflow-auto">
              <h4 className="font-semibold mb-2">解析内容</h4>
              <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                {typeof data.parsed_content === 'string'
                  ? data.parsed_content
                  : JSON.stringify(data.parsed_content, null, 2)}
              </pre>
            </div>
          )}

          {data.tables && data.tables.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-semibold">提取的表格 ({data.tables.length})</h4>
              {data.tables.map((table, index) => (
                <div key={index} className="bg-white border rounded-md p-3 overflow-auto">
                  <p className="text-xs font-medium text-primary-600 mb-2">
                    表格 #{index + 1}
                  </p>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <tbody>
                        {table.map((row, rowIndex) => (
                          <tr key={rowIndex} className="border-b">
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className="px-2 py-1 border-r text-gray-700"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )

  return (
    <PageLayout
      title="文档解析"
      description="深度解析文档内容，支持表格提取和结构化处理"
      controlPanel={controlPanel}
      content={content}
    />
  )
}

export default ParseFile


import React, { useState, useEffect } from 'react'
import PageLayout from '../components/PageLayout'
import { chunkFile, getLoadedDocuments } from '../utils/api'
import { useAsync } from '../hooks/useAsync'

const ChunkFile = () => {
  const [filename, setFilename] = useState('')
  const [loadedDocs, setLoadedDocs] = useState([])
  const [loadingDocs, setLoadingDocs] = useState(false)
  const [chunkStrategy, setChunkStrategy] = useState('fixed')
  const [chunkSize, setChunkSize] = useState(500)
  const [chunkOverlap, setChunkOverlap] = useState(50)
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
      alert('请选择要分块的文档')
      return
    }

    try {
      await execute(() =>
        chunkFile({
          filename,
          strategy: chunkStrategy,
          chunk_size: chunkSize,
          chunk_overlap: chunkOverlap,
        })
      )
      alert('文档分块成功！')
    } catch (err) {
      console.error('分块失败:', err)
    }
  }

  const controlPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">分块配置</h3>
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
              : '请先加载文档后再进行分块'}
          </p>
        </div>

        {/* 分块策略 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            分块策略
          </label>
          <select
            value={chunkStrategy}
            onChange={(e) => setChunkStrategy(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="fixed">固定大小</option>
            <option value="semantic">语义分块</option>
            <option value="recursive">递归分块</option>
          </select>
        </div>

        {/* 块大小 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            块大小: {chunkSize}
          </label>
          <input
            type="range"
            min="100"
            max="2000"
            step="100"
            value={chunkSize}
            onChange={(e) => setChunkSize(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>100</span>
            <span>2000</span>
          </div>
        </div>

        {/* 重叠大小 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            重叠大小: {chunkOverlap}
          </label>
          <input
            type="range"
            min="0"
            max="500"
            step="10"
            value={chunkOverlap}
            onChange={(e) => setChunkOverlap(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0</span>
            <span>500</span>
          </div>
        </div>

        {/* 提交按钮 */}
        <button
          type="submit"
          disabled={loading || !filename}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? '分块中...' : '开始分块'}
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
      <h3 className="text-lg font-semibold mb-4 text-gray-800">分块结果</h3>

      {loading && (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">正在分块处理...</p>
          </div>
        </div>
      )}

      {!loading && !data && (
        <div className="flex items-center justify-center h-64 text-gray-400">
          <div className="text-center">
            <p className="text-5xl mb-4">📊</p>
            <p>配置参数并开始分块</p>
          </div>
        </div>
      )}

      {data && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <p className="text-green-800 font-medium">✓ 分块完成</p>
            <p className="text-sm text-green-600 mt-1">
              输出文件: {data.output_file}
            </p>
          </div>

          <div className="bg-gray-50 rounded-md p-4">
            <h4 className="font-semibold mb-2">分块统计</h4>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-600">总块数:</dt>
                <dd className="font-medium">{data.num_chunks}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">分块策略:</dt>
                <dd className="font-medium">{data.strategy}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">块大小:</dt>
                <dd className="font-medium">{data.chunk_size}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">重叠大小:</dt>
                <dd className="font-medium">{data.chunk_overlap}</dd>
              </div>
            </dl>
          </div>

          {data.chunks && data.chunks.length > 0 && (
            <div className="space-y-2 max-h-96 overflow-auto">
              <h4 className="font-semibold">块预览</h4>
              {data.chunks.slice(0, 5).map((chunk, index) => (
                <div key={index} className="bg-white border rounded-md p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-primary-600">
                      块 #{index + 1}
                    </span>
                    <span className="text-xs text-gray-500">
                      {chunk.length} 字符
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-3">
                    {chunk}
                  </p>
                </div>
              ))}
              {data.chunks.length > 5 && (
                <p className="text-sm text-gray-500 text-center">
                  还有 {data.chunks.length - 5} 个块...
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )

  return (
    <PageLayout
      title="文档分块"
      description="将文档分割成更小的块，便于后续处理"
      controlPanel={controlPanel}
      content={content}
    />
  )
}

export default ChunkFile


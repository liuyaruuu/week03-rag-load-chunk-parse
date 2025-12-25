import React, { useState } from 'react'
import PageLayout from '../components/PageLayout'
import { loadFile } from '../utils/api'
import { useAsync } from '../hooks/useAsync'

const LoadFile = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [loaderType, setLoaderType] = useState('pymupdf')
  const { loading, error, data, execute } = useAsync()

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    setSelectedFile(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedFile) {
      alert('请选择文件')
      return
    }

    const formData = new FormData()
    formData.append('file', selectedFile)
    formData.append('loader_type', loaderType)

    try {
      await execute(() => loadFile(formData))
      alert('文档加载成功！')
    } catch (err) {
      console.error('加载失败:', err)
    }
  }

  const controlPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">加载配置</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 加载器类型选择 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            加载器类型
          </label>
          <select
            value={loaderType}
            onChange={(e) => setLoaderType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="pymupdf">PyMuPDF</option>
            <option value="pypdf">PyPDF</option>
            <option value="unstructured">Unstructured</option>
          </select>
          <p className="mt-1 text-xs text-gray-500">
            {loaderType === 'pymupdf' && 'PyMuPDF：快速、准确的PDF解析'}
            {loaderType === 'pypdf' && 'PyPDF：纯Python实现的PDF解析'}
            {loaderType === 'unstructured' && 'Unstructured：支持多种文档格式'}
          </p>
        </div>

        {/* 文件选择 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            选择文件
          </label>
          <input
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.docx,.txt,.pptx"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          {selectedFile && (
            <p className="mt-2 text-sm text-gray-600">
              已选择: {selectedFile.name}
            </p>
          )}
        </div>

        {/* 提交按钮 */}
        <button
          type="submit"
          disabled={loading || !selectedFile}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? '加载中...' : '上传并加载'}
        </button>
      </form>

      {/* 错误提示 */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
    </div>
  )

  const content = (
    <div className="h-full">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">文档预览</h3>
      
      {loading && (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">正在加载文档...</p>
          </div>
        </div>
      )}

      {!loading && !data && (
        <div className="flex items-center justify-center h-64 text-gray-400">
          <div className="text-center">
            <p className="text-5xl mb-4">📄</p>
            <p>请上传文档以开始处理</p>
          </div>
        </div>
      )}

      {data && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <p className="text-green-800 font-medium">✓ 文档加载成功</p>
            <p className="text-sm text-green-600 mt-1">
              输出文件: {data.output_file}
            </p>
          </div>

          <div className="bg-gray-50 rounded-md p-4">
            <h4 className="font-semibold mb-2">文档信息</h4>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-600">文件名:</dt>
                <dd className="font-medium">{data.filename}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">加载器:</dt>
                <dd className="font-medium">{data.loader_type}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">页数:</dt>
                <dd className="font-medium">{data.pages || 'N/A'}</dd>
              </div>
            </dl>
          </div>

          {data.content && (
            <div className="bg-white border rounded-md p-4 max-h-96 overflow-auto">
              <h4 className="font-semibold mb-2">文档内容预览</h4>
              <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                {data.content.substring(0, 1000)}
                {data.content.length > 1000 && '...'}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )

  return (
    <PageLayout
      title="文档加载"
      description="上传并加载文档，支持PDF、DOCX等多种格式"
      controlPanel={controlPanel}
      content={content}
    />
  )
}

export default LoadFile


import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  const features = [
    {
      title: '文档加载',
      description: '支持多种文档加载方式，包括 PyMuPDF、PyPDF 和 Unstructured',
      icon: '📄',
      link: '/load',
      features: ['多种加载器', '文件上传', '文档预览', '文档管理']
    },
    {
      title: '文档分块',
      description: '支持多种分块策略，实现智能文档分割',
      icon: '📊',
      link: '/chunk',
      features: ['多种分块策略', '块内容预览', '分块参数配置', '结果导出']
    },
    {
      title: '文档解析',
      description: '强大的文档解析能力，支持表格和文本混合解析',
      icon: '🔍',
      link: '/parse',
      features: ['全文解析', '分页解析', '按标题解析', '表格提取']
    }
  ]

  return (
    <div className="min-h-full bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* 头部 */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            RAG 文档处理系统
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            一站式文档处理解决方案，支持文档加载、智能分块和深度解析
          </p>
        </div>

        {/* 功能卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h2>
              <p className="text-gray-600 mb-4">
                {feature.description}
              </p>
              <ul className="space-y-2">
                {feature.features.map((item, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-700">
                    <span className="mr-2 text-primary-500">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>

        {/* 技术栈 */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            技术栈
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">⚛️</div>
              <div className="font-semibold">React</div>
              <div className="text-sm text-gray-500">前端框架</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-semibold">Vite</div>
              <div className="text-sm text-gray-500">构建工具</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🎨</div>
              <div className="font-semibold">TailwindCSS</div>
              <div className="text-sm text-gray-500">样式框架</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🚀</div>
              <div className="font-semibold">FastAPI</div>
              <div className="text-sm text-gray-500">后端框架</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home


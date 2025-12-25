import React from 'react'
import { NavLink } from 'react-router-dom'

const Layout = ({ children }) => {
  const navItems = [
    { path: '/', name: '首页', icon: '🏠' },
    { path: '/load', name: '文档加载', icon: '📄' },
    { path: '/chunk', name: '文档分块', icon: '📊' },
    { path: '/parse', name: '文档解析', icon: '🔍' },
  ]

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 左侧导航栏 */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-primary-600">RAG文档系统</h1>
          <p className="text-sm text-gray-500 mt-1">智能文档处理平台</p>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* 右侧内容区域 */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}

export default Layout


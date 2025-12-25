import React from 'react'

const PageLayout = ({ title, description, controlPanel, content }) => {
  return (
    <div className="h-full p-6">
      {/* 页面标题 */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
        {description && (
          <p className="text-gray-600 mt-2">{description}</p>
        )}
      </div>

      {/* Grid布局: 左侧控制面板 + 右侧内容显示 */}
      <div className="grid grid-cols-12 gap-6 h-[calc(100%-120px)]">
        {/* 左侧控制面板 */}
        <div className="col-span-12 lg:col-span-4 xl:col-span-3">
          <div className="bg-white rounded-lg shadow-md p-6 h-full overflow-auto">
            {controlPanel}
          </div>
        </div>

        {/* 右侧内容显示 */}
        <div className="col-span-12 lg:col-span-8 xl:col-span-9">
          <div className="bg-white rounded-lg shadow-md p-6 h-full overflow-auto">
            {content}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PageLayout


import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 300000, // 5分钟超时
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    const message = error.response?.data?.detail || error.message || '请求失败'
    console.error('API Error:', message)
    throw new Error(message)
  }
)

// API方法
export const loadFile = (formData) => {
  return api.post('/load', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

export const chunkFile = (data) => {
  return api.post('/chunk', data)
}

export const parseFile = (data) => {
  return api.post('/parse', data)
}

export const getFiles = () => {
  return api.get('/files')
}

export const getFileContent = (filename) => {
  return api.get(`/files/${filename}`)
}

export const getLoadedDocuments = () => {
  return api.get('/loaded-documents')
}

export default api


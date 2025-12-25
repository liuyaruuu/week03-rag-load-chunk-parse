import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import LoadFile from './pages/LoadFile'
import ChunkFile from './pages/ChunkFile'
import ParseFile from './pages/ParseFile'
import Home from './pages/Home'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/load" element={<LoadFile />} />
        <Route path="/chunk" element={<ChunkFile />} />
        <Route path="/parse" element={<ParseFile />} />
      </Routes>
    </Layout>
  )
}

export default App


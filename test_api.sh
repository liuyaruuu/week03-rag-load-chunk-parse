#!/bin/bash

echo "🧪 测试 RAG 文档处理系统 API"
echo "================================"
echo ""

# 测试 1: 获取已加载的文档
echo "📝 测试 1: 获取已加载的文档列表"
echo "API: GET /api/loaded-documents"
echo ""
curl -s http://localhost:8000/api/loaded-documents | jq '.'
echo ""
echo "================================"
echo ""

# 测试 2: 提取文档列表（用于显示）
echo "📋 测试 2: 提取文档名称列表"
echo ""
curl -s http://localhost:8000/api/loaded-documents | jq -r '.documents[] | "\(.original_filename) -> \(.json_filename)"'
echo ""
echo "================================"
echo ""

# 测试 3: 文档分块测试（使用JSON文件名）
echo "✂️ 测试 3: 文档分块"
echo "API: POST /api/chunk"
echo ""

# 获取第一个文档的JSON文件名
JSON_FILENAME=$(curl -s http://localhost:8000/api/loaded-documents | jq -r '.documents[0].json_filename')

if [ -n "$JSON_FILENAME" ] && [ "$JSON_FILENAME" != "null" ]; then
  echo "使用文档: $JSON_FILENAME"
  echo ""
  curl -s -X POST http://localhost:8000/api/chunk \
    -H "Content-Type: application/json" \
    -d "{
      \"filename\": \"$JSON_FILENAME\",
      \"strategy\": \"fixed\",
      \"chunk_size\": 300,
      \"chunk_overlap\": 30
    }" | jq '{
      source_json: .source_json,
      original_filename: .original_filename,
      strategy: .strategy,
      chunk_size: .chunk_size,
      num_chunks: .num_chunks,
      output_file: .output_file,
      first_chunk_preview: .chunks[0][:100]
    }'
else
  echo "❌ 没有找到可用的文档"
fi

echo ""
echo "================================"
echo ""
echo "✅ 测试完成！"


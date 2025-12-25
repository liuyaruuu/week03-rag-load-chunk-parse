from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import os
from typing import Optional
import shutil

from services.loading_service import LoadingService
from services.chunking_service import ChunkingService
from services.parsing_service import ParsingService

app = FastAPI(title="RAG Document Processing System")

# CORS配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 创建必要的目录
os.makedirs("uploads", exist_ok=True)
os.makedirs("output", exist_ok=True)

# 初始化服务
loading_service = LoadingService()
chunking_service = ChunkingService()
parsing_service = ParsingService()


class ChunkRequest(BaseModel):
    filename: str
    strategy: str = "fixed"
    chunk_size: int = 500
    chunk_overlap: int = 50


class ParseRequest(BaseModel):
    filename: str
    parse_mode: str = "full"
    extract_tables: bool = True
    extract_images: bool = True


@app.get("/")
async def root():
    return {"message": "RAG Document Processing API"}


@app.post("/api/load")
async def load_file(
    file: UploadFile = File(...),
    loader_type: str = "pymupdf"
):
    """
    文档加载端点
    支持多种加载器: pymupdf, pypdf, unstructured
    """
    try:
        # 保存上传的文件
        file_path = f"uploads/{file.filename}"
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # 调用加载服务
        result = loading_service.load_document(
            file_path=file_path,
            loader_type=loader_type
        )
        
        return JSONResponse(content=result)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/chunk")
async def chunk_file(request: ChunkRequest):
    """
    文档分块端点
    支持多种分块策略: fixed, semantic, recursive
    """
    try:
        result = chunking_service.chunk_document(
            filename=request.filename,
            strategy=request.strategy,
            chunk_size=request.chunk_size,
            chunk_overlap=request.chunk_overlap
        )
        
        return JSONResponse(content=result)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/parse")
async def parse_file(request: ParseRequest):
    """
    文档解析端点
    功能：解析PDF/MD中的表格和图片为文本，保存为JSON（含Metadata）
    
    支持的解析模式:
    - full: 全文解析（完整提取所有内容）
    - page: 分页解析（按页面单独提取）
    - heading: 按标题解析（按文档结构层次提取）
    
    提取内容：文本结构、表格数据、图片信息、元数据
    """
    try:
        result = parsing_service.parse_document(
            filename=request.filename,
            parse_mode=request.parse_mode,
            extract_tables=request.extract_tables,
            extract_images=request.extract_images
        )
        
        return JSONResponse(content=result)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/files")
async def get_files():
    """
    获取已处理文件列表
    """
    try:
        output_files = []
        if os.path.exists("output"):
            output_files = [f for f in os.listdir("output") if f.endswith(".json")]
        
        return JSONResponse(content={"files": output_files})
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/loaded-documents")
async def get_loaded_documents():
    """
    获取已加载的文档列表（仅返回 load 类型的文件）
    """
    try:
        import json
        from pathlib import Path
        
        loaded_docs = []
        
        if os.path.exists("output"):
            # 获取所有 load 类型的 JSON 文件
            load_files = [f for f in os.listdir("output") if "_load_" in f and f.endswith(".json")]
            
            # 按时间戳排序（最新的在前面）
            load_files.sort(reverse=True)
            
            for file in load_files:
                file_path = os.path.join("output", file)
                try:
                    with open(file_path, "r", encoding="utf-8") as f:
                        content = json.load(f)
                        loaded_docs.append({
                            "json_filename": file,
                            "original_filename": content.get("filename", "Unknown"),
                            "loader_type": content.get("loader_type", "Unknown"),
                            "pages": content.get("pages", 0),
                            "timestamp": content.get("timestamp", ""),
                        })
                except Exception as e:
                    print(f"Error reading {file}: {e}")
                    continue
        
        return JSONResponse(content={"documents": loaded_docs})
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/files/{filename}")
async def get_file_content(filename: str):
    """
    获取指定文件的内容
    """
    try:
        file_path = f"output/{filename}"
        
        if not os.path.exists(file_path):
            raise HTTPException(status_code=404, detail="File not found")
        
        import json
        with open(file_path, "r", encoding="utf-8") as f:
            content = json.load(f)
        
        return JSONResponse(content=content)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)


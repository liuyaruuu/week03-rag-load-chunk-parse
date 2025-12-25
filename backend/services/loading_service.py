import os
import json
from datetime import datetime
from typing import Dict, Any, List
import fitz  # PyMuPDF
from pypdf import PdfReader
from pathlib import Path


class LoadingService:
    """
    文档加载服务
    支持多种加载方式: PyMuPDF, PyPDF, Unstructured
    """
    
    def __init__(self):
        self.output_dir = "output"
        os.makedirs(self.output_dir, exist_ok=True)
    
    def load_document(
        self,
        file_path: str,
        loader_type: str = "pymupdf"
    ) -> Dict[str, Any]:
        """
        加载文档
        
        Args:
            file_path: 文档路径
            loader_type: 加载器类型 (pymupdf, pypdf, unstructured)
        
        Returns:
            包含文档信息和内容的字典
        """
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"File not found: {file_path}")
        
        # 根据加载器类型选择加载方法
        if loader_type == "pymupdf":
            result = self._load_with_pymupdf(file_path)
        elif loader_type == "pypdf":
            result = self._load_with_pypdf(file_path)
        elif loader_type == "unstructured":
            result = self._load_with_unstructured(file_path)
        else:
            raise ValueError(f"Unsupported loader type: {loader_type}")
        
        # 生成输出文件名
        filename = Path(file_path).stem
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_filename = f"{filename}_load_{timestamp}.json"
        output_path = os.path.join(self.output_dir, output_filename)
        
        # 保存结果
        result["output_file"] = output_filename
        result["timestamp"] = timestamp
        result["loader_type"] = loader_type
        
        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)
        
        return result
    
    def _load_with_pymupdf(self, file_path: str) -> Dict[str, Any]:
        """使用 PyMuPDF 加载文档"""
        doc = fitz.open(file_path)
        
        pages_content = []
        for page_num in range(len(doc)):
            page = doc[page_num]
            text = page.get_text()
            pages_content.append({
                "page": page_num + 1,
                "content": text
            })
        
        full_content = "\n\n".join([p["content"] for p in pages_content])
        
        return {
            "filename": Path(file_path).name,
            "pages": len(doc),
            "content": full_content,
            "pages_content": pages_content,
            "metadata": {
                "author": doc.metadata.get("author", ""),
                "title": doc.metadata.get("title", ""),
                "subject": doc.metadata.get("subject", ""),
            }
        }
    
    def _load_with_pypdf(self, file_path: str) -> Dict[str, Any]:
        """使用 PyPDF 加载文档"""
        reader = PdfReader(file_path)
        
        pages_content = []
        for page_num, page in enumerate(reader.pages):
            text = page.extract_text()
            pages_content.append({
                "page": page_num + 1,
                "content": text
            })
        
        full_content = "\n\n".join([p["content"] for p in pages_content])
        
        metadata = reader.metadata or {}
        
        return {
            "filename": Path(file_path).name,
            "pages": len(reader.pages),
            "content": full_content,
            "pages_content": pages_content,
            "metadata": {
                "author": metadata.get("/Author", ""),
                "title": metadata.get("/Title", ""),
                "subject": metadata.get("/Subject", ""),
            }
        }
    
    def _load_with_unstructured(self, file_path: str) -> Dict[str, Any]:
        """使用 Unstructured 加载文档"""
        try:
            from unstructured.partition.auto import partition
            
            elements = partition(filename=file_path)
            
            pages_content = []
            current_page = 1
            page_text = []
            
            for element in elements:
                element_text = str(element)
                
                # 尝试获取页码信息
                if hasattr(element.metadata, 'page_number'):
                    page_num = element.metadata.page_number
                    if page_num != current_page:
                        if page_text:
                            pages_content.append({
                                "page": current_page,
                                "content": "\n".join(page_text)
                            })
                        current_page = page_num
                        page_text = []
                
                page_text.append(element_text)
            
            # 添加最后一页
            if page_text:
                pages_content.append({
                    "page": current_page,
                    "content": "\n".join(page_text)
                })
            
            full_content = "\n\n".join([p["content"] for p in pages_content])
            
            return {
                "filename": Path(file_path).name,
                "pages": len(pages_content),
                "content": full_content,
                "pages_content": pages_content,
                "metadata": {}
            }
        
        except ImportError:
            raise ImportError("Unstructured library not installed. Install with: pip install unstructured")


import os
import json
from datetime import datetime
from typing import Dict, Any, List
from pathlib import Path


class ChunkingService:
    """
    文档分块服务
    支持多种分块策略: fixed, semantic, recursive
    """
    
    def __init__(self):
        self.output_dir = "output"
        os.makedirs(self.output_dir, exist_ok=True)
    
    def chunk_document(
        self,
        filename: str,
        strategy: str = "fixed",
        chunk_size: int = 500,
        chunk_overlap: int = 50
    ) -> Dict[str, Any]:
        """
        分块文档
        
        Args:
            filename: JSON文件名（例如：example_load_20251225_095900.json）
            strategy: 分块策略 (fixed, semantic, recursive)
            chunk_size: 块大小
            chunk_overlap: 重叠大小
        
        Returns:
            包含分块结果的字典
        """
        # 直接读取指定的JSON文件
        json_file_path = os.path.join(self.output_dir, filename)
        
        if not os.path.exists(json_file_path):
            raise FileNotFoundError(f"JSON file not found: {filename}")
        
        # 读取JSON文件内容
        with open(json_file_path, "r", encoding="utf-8") as f:
            loaded_data = json.load(f)
        
        content = loaded_data.get("content", "")
        original_filename = loaded_data.get("filename", "unknown")
        
        # 根据策略进行分块
        if strategy == "fixed":
            chunks = self._chunk_fixed(content, chunk_size, chunk_overlap)
        elif strategy == "semantic":
            chunks = self._chunk_semantic(content, chunk_size, chunk_overlap)
        elif strategy == "recursive":
            chunks = self._chunk_recursive(content, chunk_size, chunk_overlap)
        else:
            raise ValueError(f"Unsupported chunking strategy: {strategy}")
        
        # 生成输出文件名（基于原始文件名）
        base_filename = Path(original_filename).stem
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_filename = f"{base_filename}_chunk_{timestamp}.json"
        output_path = os.path.join(self.output_dir, output_filename)
        
        # 构建结果
        result = {
            "source_json": filename,
            "original_filename": original_filename,
            "strategy": strategy,
            "chunk_size": chunk_size,
            "chunk_overlap": chunk_overlap,
            "num_chunks": len(chunks),
            "chunks": chunks,
            "output_file": output_filename,
            "timestamp": timestamp
        }
        
        # 保存结果
        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)
        
        return result
    
    def _find_load_file(self, filename: str) -> str:
        """查找对应的加载文件"""
        base_name = Path(filename).stem
        
        if not os.path.exists(self.output_dir):
            return None
        
        # 查找最新的加载文件
        load_files = []
        for file in os.listdir(self.output_dir):
            if file.startswith(base_name) and "_load_" in file and file.endswith(".json"):
                load_files.append(file)
        
        if not load_files:
            return None
        
        # 按时间戳排序，返回最新的
        load_files.sort(reverse=True)
        return os.path.join(self.output_dir, load_files[0])
    
    def _chunk_fixed(
        self,
        text: str,
        chunk_size: int,
        chunk_overlap: int
    ) -> List[str]:
        """固定大小分块"""
        chunks = []
        start = 0
        text_length = len(text)
        
        while start < text_length:
            end = start + chunk_size
            chunk = text[start:end]
            
            if chunk.strip():
                chunks.append(chunk)
            
            start = end - chunk_overlap
        
        return chunks
    
    def _chunk_semantic(
        self,
        text: str,
        chunk_size: int,
        chunk_overlap: int
    ) -> List[str]:
        """语义分块 - 基于句子边界"""
        # 简化版本：按句子分割，然后组合到目标大小
        sentences = self._split_into_sentences(text)
        
        chunks = []
        current_chunk = []
        current_length = 0
        
        for sentence in sentences:
            sentence_length = len(sentence)
            
            if current_length + sentence_length > chunk_size and current_chunk:
                # 保存当前块
                chunks.append(" ".join(current_chunk))
                
                # 处理重叠
                overlap_text = " ".join(current_chunk)
                if len(overlap_text) > chunk_overlap:
                    overlap_text = overlap_text[-chunk_overlap:]
                
                current_chunk = [overlap_text, sentence]
                current_length = len(overlap_text) + sentence_length
            else:
                current_chunk.append(sentence)
                current_length += sentence_length
        
        # 添加最后一块
        if current_chunk:
            chunks.append(" ".join(current_chunk))
        
        return chunks
    
    def _chunk_recursive(
        self,
        text: str,
        chunk_size: int,
        chunk_overlap: int
    ) -> List[str]:
        """递归分块 - 尝试在不同级别的分隔符处分割"""
        separators = ["\n\n", "\n", ". ", " "]
        
        def split_text(text: str, separators: List[str]) -> List[str]:
            if not separators:
                # 没有更多分隔符，使用固定大小分块
                return self._chunk_fixed(text, chunk_size, chunk_overlap)
            
            separator = separators[0]
            splits = text.split(separator)
            
            chunks = []
            current_chunk = []
            current_length = 0
            
            for split in splits:
                split_length = len(split)
                
                if current_length + split_length > chunk_size and current_chunk:
                    chunk_text = separator.join(current_chunk)
                    
                    # 如果块仍然太大，递归处理
                    if len(chunk_text) > chunk_size * 1.5:
                        sub_chunks = split_text(chunk_text, separators[1:])
                        chunks.extend(sub_chunks)
                    else:
                        chunks.append(chunk_text)
                    
                    current_chunk = [split]
                    current_length = split_length
                else:
                    current_chunk.append(split)
                    current_length += split_length
            
            if current_chunk:
                chunk_text = separator.join(current_chunk)
                if len(chunk_text) > chunk_size * 1.5:
                    sub_chunks = split_text(chunk_text, separators[1:])
                    chunks.extend(sub_chunks)
                else:
                    chunks.append(chunk_text)
            
            return chunks
        
        return split_text(text, separators)
    
    def _split_into_sentences(self, text: str) -> List[str]:
        """简单的句子分割"""
        import re
        
        # 使用正则表达式按句子分割
        sentences = re.split(r'(?<=[.!?])\s+', text)
        return [s.strip() for s in sentences if s.strip()]


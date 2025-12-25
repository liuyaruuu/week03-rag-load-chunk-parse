import os
import json
from datetime import datetime
from typing import Dict, Any, List, Optional
from pathlib import Path


class ParsingService:
    """
    文档解析服务
    主要功能：解析PDF/MD中的表格和图片为文本，保存为JSON（含Metadata）
    
    加载工具：PyMuPDF、PyPDF、Unstructured
    解析模式：全文解析、分页解析、按标题解析
    提取内容：表格数据、图片信息、文本结构、元数据
    """
    
    def __init__(self):
        self.output_dir = "output"
        os.makedirs(self.output_dir, exist_ok=True)
    
    def parse_document(
        self,
        filename: str,
        parse_mode: str = "full",
        extract_tables: bool = True,
        extract_images: bool = True
    ) -> Dict[str, Any]:
        """
        解析文档 - 提取表格、图片和结构化文本
        
        Args:
            filename: JSON文件名（例如：example_load_20251225_095900.json）
                     或原始文件名（将自动查找对应的加载文件）
            parse_mode: 解析模式
                - full: 全文解析（完整提取所有内容）
                - page: 分页解析（按页面单独提取）
                - heading: 按标题解析（按文档结构层次提取）
            extract_tables: 是否提取表格数据
            extract_images: 是否提取图片信息
        
        Returns:
            包含解析结果的字典，包括：
            - parsed_content: 解析后的文本内容
            - tables: 提取的表格数据
            - images: 图片信息（位置、尺寸、说明等）
            - metadata: 文档元数据
            - structure: 文档结构信息
        """
        # 判断是JSON文件名还是原始文件名
        if filename.endswith('.json') and '_load_' in filename:
            # 直接读取指定的JSON文件
            json_file_path = os.path.join(self.output_dir, filename)
            if not os.path.exists(json_file_path):
                raise FileNotFoundError(f"JSON file not found: {filename}")
        else:
            # 查找对应的加载文件
            load_file = self._find_load_file(filename)
            if not load_file:
                raise FileNotFoundError(f"No loaded file found for: {filename}")
            json_file_path = load_file
        
        # 读取JSON文件内容
        with open(json_file_path, "r", encoding="utf-8") as f:
            loaded_data = json.load(f)
        
        original_filename = loaded_data.get("filename", "unknown")
        loader_type = loaded_data.get("loader_type", "unknown")
        
        # 根据解析模式进行解析
        if parse_mode == "full":
            parsed_content = self._parse_full(loaded_data)
        elif parse_mode == "page":
            parsed_content = self._parse_by_page(loaded_data)
        elif parse_mode == "heading":
            parsed_content = self._parse_by_heading(loaded_data)
        else:
            raise ValueError(f"Unsupported parse mode: {parse_mode}")
        
        # 提取表格（如果需要）
        tables = []
        if extract_tables:
            tables = self._extract_tables(loaded_data)
        
        # 提取图片信息（如果需要）
        images = []
        if extract_images:
            images = self._extract_images(loaded_data)
        
        # 生成输出文件名（基于原始文件名）
        base_filename = Path(original_filename).stem
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_filename = f"{base_filename}_parse_{timestamp}.json"
        output_path = os.path.join(self.output_dir, output_filename)
        
        # 构建结果（含Metadata）
        result = {
            "source_json": filename if filename.endswith('.json') else None,
            "original_filename": original_filename,
            "loader_type": loader_type,
            "parse_mode": parse_mode,
            "extract_tables": extract_tables,
            "extract_images": extract_images,
            "parsed_content": parsed_content,
            "tables": tables,
            "num_tables": len(tables),
            "images": images,
            "num_images": len(images),
            "metadata": {
                "original_file": original_filename,
                "loader": loader_type,
                "parse_mode": parse_mode,
                "timestamp": timestamp,
                "total_tables": len(tables),
                "total_images": len(images),
            },
            "output_file": output_filename,
            "timestamp": timestamp
        }
        
        # 保存结果
        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)
        
        return result
    
    def _find_load_file(self, filename: str) -> Optional[str]:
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
    
    def _parse_full(
        self,
        loaded_data: Dict[str, Any]
    ) -> str:
        """
        全文解析 - 提取完整的文档文本内容
        清理格式，规范化文本
        """
        content = loaded_data.get("content", "")
        
        # 清理和规范化文本
        parsed = self._clean_text(content)
        
        return parsed
    
    def _parse_by_page(
        self,
        loaded_data: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        """
        分页解析 - 按页面单独提取文本
        保留页面结构，便于定位
        """
        pages_content = loaded_data.get("pages_content", [])
        
        parsed_pages = []
        for page_info in pages_content:
            page_num = page_info.get("page", 0)
            content = page_info.get("content", "")
            
            # 清理该页内容
            parsed_content = self._clean_text(content)
            
            parsed_pages.append({
                "page": page_num,
                "content": parsed_content,
                "char_count": len(parsed_content),
                "word_count": len(parsed_content.split())
            })
        
        return parsed_pages
    
    def _parse_by_heading(
        self,
        loaded_data: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        """
        按标题解析 - 按文档结构层次提取
        识别标题层级，保持文档结构
        """
        content = loaded_data.get("content", "")
        
        # 检测文档章节结构
        sections = self._detect_sections(content)
        
        parsed_sections = []
        for section in sections:
            heading = section.get("heading", "")
            section_content = section.get("content", "")
            
            # 清理该章节内容
            parsed_content = self._clean_text(section_content)
            
            parsed_sections.append({
                "heading": heading,
                "level": section.get("level", 1),  # 标题层级
                "content": parsed_content,
                "char_count": len(parsed_content),
                "word_count": len(parsed_content.split())
            })
        
        return parsed_sections
    
    def _extract_tables(self, loaded_data: Dict[str, Any]) -> List[List[List[str]]]:
        """提取表格数据"""
        # 这是一个简化的表格检测
        # 在实际应用中，应该使用更复杂的表格检测算法
        
        content = loaded_data.get("content", "")
        tables = []
        
        # 简单的表格检测：查找多行包含制表符或多个空格的内容
        lines = content.split("\n")
        current_table = []
        
        for line in lines:
            # 检测是否像表格行（包含多个空格或制表符）
            if "\t" in line or "  " in line:
                # 分割行
                cells = [cell.strip() for cell in line.split("\t") if cell.strip()]
                if not cells:
                    cells = [cell.strip() for cell in line.split("  ") if cell.strip()]
                
                if len(cells) > 1:
                    current_table.append(cells)
            else:
                # 如果当前表格有内容，保存它
                if len(current_table) > 2:  # 至少3行才算表格
                    tables.append(current_table)
                current_table = []
        
        # 保存最后一个表格
        if len(current_table) > 2:
            tables.append(current_table)
        
        return tables
    
    def _clean_text(self, text: str) -> str:
        """清理文本"""
        import re
        
        # 移除多余的空白
        text = re.sub(r'\s+', ' ', text)
        
        # 移除特殊字符
        text = re.sub(r'[\x00-\x08\x0b-\x0c\x0e-\x1f\x7f-\x9f]', '', text)
        
        return text.strip()
    
    def _detect_sections(self, content: str) -> List[Dict[str, Any]]:
        """
        检测文档章节结构
        识别标题层级（全大写、数字编号、特定格式等）
        """
        import re
        
        lines = content.split("\n")
        sections = []
        current_section = {"heading": "Introduction", "level": 1, "content": []}
        
        for line in lines:
            stripped = line.strip()
            if not stripped:
                continue
            
            # 检测不同级别的标题
            level = 0
            
            # 一级标题：全大写且较短
            if stripped.isupper() and len(stripped) < 100:
                level = 1
            # 二级标题：数字开头（如 "1. ", "2.3 "）
            elif re.match(r'^\d+\.?\s+[A-Z]', stripped):
                level = 2
            # 三级标题：字母开头且首字母大写
            elif re.match(r'^[A-Z][a-z]+(\s+[A-Z][a-z]+)*$', stripped):
                level = 3
            
            if level > 0:
                # 保存当前章节
                if current_section["content"]:
                    current_section["content"] = "\n".join(current_section["content"])
                    sections.append(current_section)
                
                # 开始新章节
                current_section = {
                    "heading": stripped,
                    "level": level,
                    "content": []
                }
            else:
                current_section["content"].append(line)
        
        # 保存最后一个章节
        if current_section["content"]:
            current_section["content"] = "\n".join(current_section["content"])
            sections.append(current_section)
        
        return sections
    
    def _extract_images(self, loaded_data: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        提取图片信息
        记录图片位置、尺寸、说明文字等元数据
        
        注意：这是一个简化版本，实际实现需要根据loader_type使用不同的方法
        """
        images = []
        loader_type = loaded_data.get("loader_type", "")
        
        # 对于PyMuPDF加载的文档，可以提取更详细的图片信息
        if loader_type == "pymupdf":
            # 这里可以添加PyMuPDF的图片提取逻辑
            # 例如：遍历每一页，提取图片对象
            pages_content = loaded_data.get("pages_content", [])
            for page_info in pages_content:
                page_num = page_info.get("page", 0)
                # 简单示例：检测图片标记文本
                content = page_info.get("content", "")
                if "图" in content or "Fig" in content or "Figure" in content:
                    images.append({
                        "page": page_num,
                        "type": "detected_reference",
                        "description": "文档中可能包含图片引用"
                    })
        
        # 对于其他加载器，可以有不同的处理方式
        # 这里返回基本的占位信息
        if not images:
            images.append({
                "info": "图片提取功能需要根据具体的loader类型实现",
                "loader_type": loader_type,
                "status": "placeholder"
            })
        
        return images
    


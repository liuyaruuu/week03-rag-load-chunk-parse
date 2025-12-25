from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """应用配置"""
    
    # API配置
    API_V1_STR: str = "/api"
    PROJECT_NAME: str = "RAG Document Processing System"
    
    # CORS配置
    BACKEND_CORS_ORIGINS: list = ["http://localhost:3000"]
    
    # 文件上传配置
    UPLOAD_DIR: str = "uploads"
    OUTPUT_DIR: str = "output"
    MAX_UPLOAD_SIZE: int = 100 * 1024 * 1024  # 100MB
    
    # OpenAI配置
    OPENAI_API_KEY: Optional[str] = None
    OPENAI_MODEL: str = "gpt-3.5-turbo"
    
    # HuggingFace配置
    HUGGINGFACE_API_KEY: Optional[str] = None
    HUGGINGFACE_MODEL: str = "facebook/bart-large-cnn"
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()


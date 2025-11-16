# app/core/config.py (수정된 전체 코드)

from pydantic_settings import BaseSettings

class Settings(BaseSettings):

    # MongoDB 설정
    STG_MONGODB_URI: str    
    PROD_MONGODB_URI: str

    # 💡 [추가] JWT 토큰 암호화를 위한 시크릿 키
    SECRET_KEY: str

    class Config:
        env_file = ".env" 
        env_file_encoding = "utf-8"

settings = Settings()
# app/db/auth_models.py (새로 생성)

from sqlmodel import SQLModel, Field
from typing import Optional

# SQLite의 'users' 테이블 정의
class User(SQLModel, table=True):
    __tablename__ = "users" 
    
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True, nullable=False)
    hashed_password: str = Field(nullable=False)
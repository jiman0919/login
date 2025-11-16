# app/db/auth_sqlite_db.py (수정된 전체 코드)

from sqlmodel import create_engine, Session
# 💡 [수정] 상대 경로(.)를 사용해 'auth_models' 파일을 바라보도록 변경
from .auth_models import SQLModel, User 
from typing import Generator

# (이하 코드는 SQLite 버전 그대로 유지)

DATABASE_URL = "sqlite:///./fastapi_db.db" 
# (이 DB 파일은 backend 폴더 루트에 생성됩니다)

engine = create_engine(
    DATABASE_URL, 
    echo=True, 
    connect_args={"check_same_thread": False}
)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session
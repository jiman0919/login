# app/core/lifespan.py (수정된 전체 코드)

from contextlib import asynccontextmanager
from fastapi import FastAPI
from app.db.mongodb import init_mongo_client, close_mongo_client
# 💡 [추가] 우리가 만든 SQLite 테이블 생성 함수를 import 합니다.
from app.db.auth_sqlite_db import create_db_and_tables as create_sqlite_auth_tables


@asynccontextmanager
async def lifespan(app: FastAPI):
    # 앱 실행
    await init_mongo_client(app) # 1. 기존 MongoDB 초기화
    create_sqlite_auth_tables()    # 2. 💡 [추가] SQLite 'users' 테이블 생성
    
    yield
    
    # 앱 종료
    await close_mongo_client(app)
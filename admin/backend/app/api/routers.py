# app/api/routers.py (수정된 전체 코드)

from fastapi import APIRouter
from . import conversations, surveys, metrics
from . import user_query
# 💡 [추가] 1. 우리가 만든 auth 라우터를 import 합니다.
from . import auth

router = APIRouter()

# 💡 [추가] 2. auth 라우터를 '/api' prefix로 포함시킵니다.
router.include_router(
    auth.router,
    prefix="/api",
    tags=["Authentication"] # (태그명은 'Authentication'으로 지정)
)

router.include_router(
    conversations.router,
    prefix="/api",
    tags=["Conversations"]
)

router.include_router(
    user_query.router,
    prefix="/api", # /api/user-query-data 경로로 API가 노출됩니다.
    tags=["UserQuery"]
)
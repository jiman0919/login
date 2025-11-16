# app/api/auth.py (새로 만드는 파일 - config.py 미사용 버전)

from fastapi import APIRouter, Depends, HTTPException, status, Body, Response, Request
from fastapi.security import OAuth2PasswordRequestForm
from typing import Optional
import bcrypt
from jose import jwt, JWTError
from sqlmodel import Session, select

# 1. 💡 우리가 복사한 SQLite DB 파일들을 import
from ..db.auth_sqlite_db import get_session
from ..db.auth_models import User

# --- 라우터 및 보안 설정 ---
router = APIRouter()

# 2. 💡 [중요] .env나 config.py 없이, SECRET_KEY를 여기에 직접 하드코딩합니다.
# (우리가 'Login/backend/app.py'에서 했던 방식)
SECRET_KEY = "YOUR_SECRET_KEY_REPLACE_ME" # 👈 나중에 복잡한 값으로 변경
ALGORITHM = "HS256"
ACCESS_TOKEN_COOKIE_NAME = "admin_access_token"


# --- 3. 데이터 모델 (Pydantic) ---
from pydantic import BaseModel, Field

class TokenData(BaseModel):
    username: Optional[str] = None
    
class ChangePasswordRequest(BaseModel):
    old_password: str
    new_password: str = Field(min_length=8)

class AdminCreate(BaseModel):
    username: str
    password: str = Field(min_length=8)
    
class UserOut(BaseModel):
    username: str
    id: int

# --- 4. 보안 함수 (bcrypt 직접 사용) ---
# (Login/backend/app.py에서 복사한 함수들)

def verify_password(plain_password, hashed_password):
    plain_bytes = plain_password.encode('utf-8')
    hashed_bytes = hashed_password.encode('utf-8')
    return bcrypt.checkpw(plain_bytes, hashed_bytes)

def get_password_hash(password):
    password_bytes = password.encode('utf-8')
    salt = bcrypt.gensalt()
    hashed_bytes = bcrypt.hashpw(password_bytes, salt)
    return hashed_bytes.decode('utf-8') 

def get_user_from_db(username: str, session: Session):
    statement = select(User).where(User.username == username) 
    user = session.exec(statement).first()
    return user

def create_access_token(data: dict):
    to_encode = data.copy()
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# --- 5. 인증 미들웨어 (쿠키 기반) ---

async def get_current_user(
    request: Request,
    session: Session = Depends(get_session) # 👈 SQLite 세션을 사용
):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="인증에 실패했습니다. 다시 로그인해주세요.",
    )
    
    token = request.cookies.get(ACCESS_TOKEN_COOKIE_NAME)
    if token is None:
        raise credentials_exception
        
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
        
    user = get_user_from_db(username, session) 
    if user is None:
        raise credentials_exception
    return user

# --- 6. API 엔드포인트들 ---
# (Login/backend/app.py에서 복사한 엔드포인트들)

@router.post("/login")
async def login_for_access_token(
    response: Response,
    form_data: OAuth2PasswordRequestForm = Depends(),
    session: Session = Depends(get_session) # 👈 SQLite 세션
):
    user = get_user_from_db(form_data.username, session) 
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="아이디 또는 비밀번호가 잘못되었습니다.",
        )
        
    access_token = create_access_token(data={"sub": user.username})
    
    response.set_cookie(
        key=ACCESS_TOKEN_COOKIE_NAME,
        value=access_token,
        httponly=True,
        samesite="lax",
        secure=False, 
        max_age=60 * 60 * 24 
    )
    return UserOut(username=user.username, id=user.id)


@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie(
        key=ACCESS_TOKEN_COOKIE_NAME,
        httponly=True,
        samesite="lax",
        secure=False,
    )
    return {"message": "로그아웃 되었습니다."}

@router.get("/users/me", response_model=UserOut)
async def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.post("/admin/change-password")
async def change_admin_password(
    password_data: ChangePasswordRequest = Body(...),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if not verify_password(password_data.old_password, current_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="현재 비밀번호가 일치하지 않습니다.",
        )
        
    current_user.hashed_password = get_password_hash(password_data.new_password)
    session.add(current_user)
    session.commit()
    session.refresh(current_user)
    
    return {"message": "비밀번호가 성공적으로 변경되었습니다. 보안을 위해 다시 로그인해야 합니다."}

@router.post("/admin/create-first-admin")
async def create_first_admin(
    admin_data: AdminCreate,
    session: Session = Depends(get_session)
):
    existing_user = get_user_from_db(admin_data.username, session)
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="이미 존재하는 관리자 ID입니다.")

    hashed_password = get_password_hash(admin_data.password)
    new_admin = User(username=admin_data.username, hashed_password=hashed_password)
    
    session.add(new_admin)
    session.commit()
    session.refresh(new_admin)
    
    return {"message": f"관리자 계정 '{admin_data.username}'이 성공적으로 생성되었습니다."}
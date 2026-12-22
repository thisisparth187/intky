"""Project Bridge backend — Phase 1: auth + skill extraction.

Run: uvicorn app.main:app --reload --port 8000  (from backend/)
Docs: http://localhost:8000/docs
Database: SQLite by default; set DATABASE_URL to a Supabase/PostgreSQL connection string for production.
AI extraction: set AI_API_KEY (OpenAI-compatible) — keyword fallback otherwise.
"""
import os

from dotenv import load_dotenv

load_dotenv()  # backend/.env, same pattern as frontend .env
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from passlib.context import CryptContext
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import Column, DateTime, Integer, String, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from .skills import CANONICAL_SKILLS, extract_skills

DATABASE_URL = os.getenv("DATABASE_URL") or "sqlite:///./projectbridge.db"
# Supabase gives postgresql://... — SQLAlchemy needs the psycopg driver prefix.
if DATABASE_URL.startswith("postgresql://"):
    DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg://", 1)
elif DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql+psycopg://", 1)
JWT_SECRET = os.getenv("JWT_SECRET", "dev-only-change-me")
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {},
    pool_pre_ping=True,
)
SessionLocal = sessionmaker(bind=engine, autoflush=False)
Base = declarative_base()
pwd = CryptContext(schemes=["bcrypt"], deprecated="auto")

ROLES = ("student", "company", "faculty")


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, nullable=False)
    organisation = Column(String, default="")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


Base.metadata.create_all(engine)

app = FastAPI(title="Project Bridge API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:5173").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


def db():
    session = SessionLocal()
    try:
        yield session
    finally:
        session.close()


class RegisterIn(BaseModel):
    name: str = Field(min_length=2)
    email: EmailStr
    password: str = Field(min_length=6)
    role: str
    organisation: str = ""


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class ExtractIn(BaseModel):
    text: str = Field(min_length=10)
    title: str = ""


def make_token(user: User) -> str:
    payload = {
        "sub": str(user.id),
        "email": user.email,
        "role": user.role,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")


def public_user(user: User) -> dict:
    return {
        "id": user.id, "name": user.name, "email": user.email,
        "role": user.role, "organisation": user.organisation,
    }




def require_user(authorization: str = Header(default=""), session=Depends(db)) -> User:
    if not authorization.startswith("Bearer "):
        raise HTTPException(401, "Missing bearer token")
    try:
        payload = jwt.decode(authorization[7:], JWT_SECRET, algorithms=["HS256"])
    except jwt.PyJWTError:
        raise HTTPException(401, "Invalid or expired token")
    user = session.get(User, int(payload["sub"]))
    if not user:
        raise HTTPException(401, "User not found")
    return user


@app.get("/health")
def health():
    return {"status": "ok", "service": "project-bridge-api"}


@app.get("/skills")
def list_skills():
    return {"skills": CANONICAL_SKILLS}


@app.post("/auth/register", status_code=201)
def register(body: RegisterIn, session=Depends(db)):
    if body.role not in ROLES:
        raise HTTPException(422, f"role must be one of {ROLES}")
    if session.query(User).filter_by(email=body.email.lower()).first():
        raise HTTPException(409, "Email already registered")
    user = User(
        name=body.name.strip(),
        email=body.email.lower(),
        password_hash=pwd.hash(body.password),
        role=body.role,
        organisation=body.organisation.strip(),
    )
    session.add(user)
    session.commit()
    session.refresh(user)
    return {"token": make_token(user), "user": public_user(user)}


@app.post("/auth/login")
def login(body: LoginIn, session=Depends(db)):
    user = session.query(User).filter_by(email=body.email.lower()).first()
    if not user or not pwd.verify(body.password, user.password_hash):
        raise HTTPException(401, "Invalid email or password")
    return {"token": make_token(user), "user": public_user(user)}


@app.get("/auth/me")
def me(user: User = Depends(require_user)):
    return public_user(user)


@app.post("/extract/project-skills")
async def extract_project_skills(body: ExtractIn, user: User = Depends(require_user)):
    """Company problem statement -> required skills (AI when key set, else keyword)."""
    text = f"{body.title}\n{body.text}".strip()
    return await extract_skills(text, "company project problem statement")


@app.post("/extract/student-skills")
async def extract_student_skills(body: ExtractIn, user: User = Depends(require_user)):
    """Student resume / bio / project text -> student skills with proficiency."""
    result = await extract_skills(body.text, "student resume or profile text")
    for s in result["skills"]:
        s["proficiency"] = s.pop("requiredProficiency")
    return result

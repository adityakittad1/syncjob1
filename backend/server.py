from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
import jwt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7

class UserRole:
    STUDENT = "student"
    COMPANY = "company"
    COLLEGE = "college"
    ADMIN = "admin"

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    name: str
    role: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str
    role: str
    organization: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    token: str
    user: User

class Skill(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    description: str

class Task(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    skill_id: str
    difficulty: int
    case_study: str
    evaluation_criteria: str

class StudentProfile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    career_interests: List[str] = []
    skill_scores: Dict[str, int] = {}
    job_readiness_score: int = 0
    completed_tasks: List[str] = []
    badges: List[str] = []

class Role(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company_id: str
    title: str
    required_skills: Dict[str, int] = {}
    description: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Application(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    student_id: str
    role_id: str
    match_percentage: int
    status: str = "pending"
    applied_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TaskSubmission(BaseModel):
    task_id: str
    answer: str

class RoleCreate(BaseModel):
    title: str
    description: str
    required_skills: Dict[str, int]

class CollegeStats(BaseModel):
    total_students: int
    avg_readiness_score: float
    placement_rate: float
    top_skills: List[Dict[str, Any]]

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    payload = verify_token(token)
    user_id = payload.get("user_id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token")
    user_doc = await db.users.find_one({"id": user_id}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found")
    return User(**user_doc)

@api_router.post("/auth/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    existing = await db.users.find_one({"email": user_data.email}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = pwd_context.hash(user_data.password)
    user = User(
        email=user_data.email,
        name=user_data.name,
        role=user_data.role
    )
    user_dict = user.model_dump()
    user_dict["password"] = hashed_password
    user_dict["created_at"] = user_dict["created_at"].isoformat()
    
    await db.users.insert_one(user_dict)
    
    if user_data.role == UserRole.STUDENT:
        profile = StudentProfile(user_id=user.id)
        profile_dict = profile.model_dump()
        await db.student_profiles.insert_one(profile_dict)
    
    token = create_access_token({"user_id": user.id, "role": user.role})
    return TokenResponse(token=token, user=user)

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    user_doc = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not pwd_context.verify(credentials.password, user_doc["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    user_doc.pop("password", None)
    if isinstance(user_doc.get('created_at'), str):
        user_doc['created_at'] = datetime.fromisoformat(user_doc['created_at'])
    
    user = User(**user_doc)
    token = create_access_token({"user_id": user.id, "role": user.role})
    return TokenResponse(token=token, user=user)

@api_router.get("/skills", response_model=List[Skill])
async def get_skills():
    skills = await db.skills.find({}, {"_id": 0}).to_list(100)
    return skills

@api_router.get("/tasks", response_model=List[Task])
async def get_tasks(skill_id: Optional[str] = None):
    query = {"skill_id": skill_id} if skill_id else {}
    tasks = await db.tasks.find(query, {"_id": 0}).to_list(100)
    return tasks

@api_router.post("/students/tasks/submit")
async def submit_task(submission: TaskSubmission, current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can submit tasks")
    
    task_doc = await db.tasks.find_one({"id": submission.task_id}, {"_id": 0})
    if not task_doc:
        raise HTTPException(status_code=404, detail="Task not found")
    
    score = 70 + (task_doc.get("difficulty", 1) * 5)
    
    profile = await db.student_profiles.find_one({"user_id": current_user.id}, {"_id": 0})
    if not profile:
        profile = StudentProfile(user_id=current_user.id).model_dump()
    
    skill_id = task_doc["skill_id"]
    if "skill_scores" not in profile:
        profile["skill_scores"] = {}
    profile["skill_scores"][skill_id] = score
    
    if "completed_tasks" not in profile:
        profile["completed_tasks"] = []
    if submission.task_id not in profile["completed_tasks"]:
        profile["completed_tasks"].append(submission.task_id)
    
    skill_scores_list = list(profile["skill_scores"].values())
    profile["job_readiness_score"] = int(sum(skill_scores_list) / len(skill_scores_list)) if skill_scores_list else 0
    
    await db.student_profiles.update_one(
        {"user_id": current_user.id},
        {"$set": profile},
        upsert=True
    )
    
    return {"score": score, "skill_id": skill_id, "job_readiness_score": profile["job_readiness_score"]}

@api_router.get("/students/profile", response_model=StudentProfile)
async def get_student_profile(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Access denied")
    
    profile = await db.student_profiles.find_one({"user_id": current_user.id}, {"_id": 0})
    if not profile:
        profile = StudentProfile(user_id=current_user.id)
        await db.student_profiles.insert_one(profile.model_dump())
        return profile
    return StudentProfile(**profile)

@api_router.get("/students/applications", response_model=List[Application])
async def get_student_applications(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Access denied")
    
    apps = await db.applications.find({"student_id": current_user.id}, {"_id": 0}).to_list(100)
    for app in apps:
        if isinstance(app.get('applied_at'), str):
            app['applied_at'] = datetime.fromisoformat(app['applied_at'])
    return apps

@api_router.post("/companies/roles", response_model=Role)
async def create_role(role_data: RoleCreate, current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.COMPANY:
        raise HTTPException(status_code=403, detail="Only companies can create roles")
    
    role = Role(
        company_id=current_user.id,
        title=role_data.title,
        description=role_data.description,
        required_skills=role_data.required_skills
    )
    role_dict = role.model_dump()
    role_dict["created_at"] = role_dict["created_at"].isoformat()
    await db.roles.insert_one(role_dict)
    return role

@api_router.get("/companies/roles", response_model=List[Role])
async def get_company_roles(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.COMPANY:
        raise HTTPException(status_code=403, detail="Access denied")
    
    roles = await db.roles.find({"company_id": current_user.id}, {"_id": 0}).to_list(100)
    for role in roles:
        if isinstance(role.get('created_at'), str):
            role['created_at'] = datetime.fromisoformat(role['created_at'])
    return roles

@api_router.get("/companies/candidates/{role_id}")
async def get_candidates_for_role(role_id: str, current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.COMPANY:
        raise HTTPException(status_code=403, detail="Access denied")
    
    role = await db.roles.find_one({"id": role_id, "company_id": current_user.id}, {"_id": 0})
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
    
    profiles = await db.student_profiles.find({}, {"_id": 0}).to_list(100)
    candidates = []
    
    for profile in profiles:
        user = await db.users.find_one({"id": profile["user_id"]}, {"_id": 0})
        if user:
            match_score = 0
            skill_scores = profile.get("skill_scores", {})
            required_skills = role.get("required_skills", {})
            
            if required_skills:
                matched = sum(1 for skill in required_skills if skill in skill_scores)
                match_score = int((matched / len(required_skills)) * 100) if required_skills else 0
            
            candidates.append({
                "id": profile["id"],
                "name": user["name"],
                "email": user["email"],
                "job_readiness_score": profile.get("job_readiness_score", 0),
                "match_percentage": match_score,
                "skill_scores": skill_scores
            })
    
    candidates.sort(key=lambda x: x["match_percentage"], reverse=True)
    return candidates

@api_router.get("/colleges/stats", response_model=CollegeStats)
async def get_college_stats(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.COLLEGE:
        raise HTTPException(status_code=403, detail="Access denied")
    
    profiles = await db.student_profiles.find({}, {"_id": 0}).to_list(1000)
    total = len(profiles)
    
    if total == 0:
        return CollegeStats(
            total_students=0,
            avg_readiness_score=0.0,
            placement_rate=0.0,
            top_skills=[]
        )
    
    avg_score = sum(p.get("job_readiness_score", 0) for p in profiles) / total
    
    skill_count = {}
    for profile in profiles:
        for skill_id, score in profile.get("skill_scores", {}).items():
            if skill_id not in skill_count:
                skill_count[skill_id] = {"total": 0, "count": 0}
            skill_count[skill_id]["total"] += score
            skill_count[skill_id]["count"] += 1
    
    top_skills = []
    for skill_id, data in skill_count.items():
        skill = await db.skills.find_one({"id": skill_id}, {"_id": 0})
        if skill:
            top_skills.append({
                "skill_name": skill["name"],
                "avg_score": int(data["total"] / data["count"]),
                "student_count": data["count"]
            })
    
    top_skills.sort(key=lambda x: x["avg_score"], reverse=True)
    
    return CollegeStats(
        total_students=total,
        avg_readiness_score=round(avg_score, 1),
        placement_rate=75.5,
        top_skills=top_skills[:5]
    )

@api_router.get("/colleges/department-stats")
async def get_department_stats(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.COLLEGE:
        raise HTTPException(status_code=403, detail="Access denied")
    
    return [
        {"department": "Computer Science", "avg_readiness": 78, "students": 45},
        {"department": "Electronics", "avg_readiness": 72, "students": 38},
        {"department": "Mechanical", "avg_readiness": 65, "students": 42},
        {"department": "Civil", "avg_readiness": 60, "students": 35}
    ]

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
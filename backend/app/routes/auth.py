from fastapi import APIRouter, HTTPException
from app.database import db
from app.schemas import RegisterUser, LoginUser

router = APIRouter()

@router.post("/register")
def register_user(data: RegisterUser):
    if db.users.find_one({"email": data.email}):
        raise HTTPException(status_code=400, detail="User already exists")

    db.users.insert_one(data.dict())
    return {"message": "User registered successfully"}

@router.post("/login")
def login_user(data: LoginUser):
    user = db.users.find_one({
        "email": data.email,
        "password": data.password
    })

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return {
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user["role"]
        }
    }

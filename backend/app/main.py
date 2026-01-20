from fastapi import FastAPI
from app.database import db
from app.routes import auth
from fastapi.middleware.cors import CORSMiddleware




app = FastAPI()

app.include_router(auth.router, prefix="/auth")

@app.get("/")
def root():
    return {"message": "LoadIn backend is running"}


@app.get("/test-db")
def test_db():
    db.test.insert_one({"status": "connected"})
    return {"db": "MongoDB connected successfully"}

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],   # 👈 allows OPTIONS
    allow_headers=["*"],
)


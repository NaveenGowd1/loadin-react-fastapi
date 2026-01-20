from pydantic import BaseModel

class RegisterUser(BaseModel):
    name: str
    email: str
    phone: str
    password: str
    role: str

class LoginUser(BaseModel):
    email: str
    password: str

from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=100)
    name: str = Field(min_length=1, max_length=120)
    age: int = Field(ge=10, le=100)
    interests: list[str] = Field(default_factory=list)
    cigs_per_day_before: int = Field(default=10, ge=0, le=100)
    price_per_cig: float = Field(default=20.0, ge=0, le=500)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: EmailStr
    name: str
    age: int
    interests: list[str]
    cigs_per_day_before: int
    price_per_cig: float

    model_config = {"from_attributes": True}


class UserUpdate(BaseModel):
    cigs_per_day_before: int | None = Field(default=None, ge=0, le=100)
    price_per_cig: float | None = Field(default=None, ge=0, le=500)


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut
from datetime import datetime

from pydantic import BaseModel, Field


class LogCreate(BaseModel):
    episodes: int = Field(ge=0, le=200)
    triggers: list[str] = Field(default_factory=list)
    craving_intensity: int = Field(ge=1, le=10)


class LogOut(BaseModel):
    id: int
    date: datetime
    episodes: int
    triggers: list[str]
    craving_intensity: int

    model_config = {"from_attributes": True}
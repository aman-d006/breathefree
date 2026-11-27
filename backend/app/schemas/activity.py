from pydantic import BaseModel, Field


class SOSRequest(BaseModel):
    trigger: str
    craving_before: int = Field(ge=1, le=10)
    craving_after: int = Field(default=1, ge=1, le=10)


class ActivityOut(BaseModel):
    type: str
    title: str
    duration: int
    content: str


class SOSResult(BaseModel):
    helped: bool
    message: str
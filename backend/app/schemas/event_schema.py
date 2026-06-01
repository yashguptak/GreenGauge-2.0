from pydantic import BaseModel

class Event(BaseModel):

    title: str

    date: str

    location: str

    description: str

    registration_link: str
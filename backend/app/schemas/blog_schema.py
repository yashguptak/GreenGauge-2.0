from pydantic import BaseModel

class Blog(BaseModel):

    title: str

    category: str

    image: str

    description: str
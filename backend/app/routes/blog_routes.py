from fastapi import APIRouter

from app.services.blog_service import (
    get_blogs
)

router = APIRouter()

@router.get("/blogs")

async def blogs():

    return get_blogs()
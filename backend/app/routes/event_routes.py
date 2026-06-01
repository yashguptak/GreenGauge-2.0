from fastapi import APIRouter

from app.services.event_Service import (
    get_events
)

router = APIRouter()

@router.get("/events")

async def events():

    return get_events()
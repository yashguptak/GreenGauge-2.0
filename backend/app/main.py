from fastapi import FastAPI
##from app.routes.chat_routes import router as chat_router
from fastapi.middleware.cors import (
    CORSMiddleware
)
from app.routes.blog_routes import (
    router as blog_router
)

from app.routes.event_routes import (
    router as event_router
)

from app.routes.chat_routes import (
    router as chat_router
)
from app.routes.prediction_routes import (
    router as prediction_router
)


# =========================================================

# =========================================================
# CREATE APP
# =========================================================

app = FastAPI(

    title="GreenGauge API",

    description="AI-powered carbon footprint prediction platform",

    version="1.0.0"
)
app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:5173",

        "http://127.0.0.1:5173",

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)
# =========================================================
# INCLUDE ROUTES
# =========================================================
##app.include_router(
    ##chat_router,
    ##prefix="/api"
##)
app.include_router(
    blog_router,
    prefix="/api"
)

app.include_router(
    event_router,
    prefix="/api"
)

app.include_router(
    chat_router,
    prefix="/api"
)
app.include_router(
    prediction_router,
    prefix="/api"
)

# =========================================================
# ROOT ENDPOINT
# =========================================================

@app.get("/")

async def root():

    return {

        "message":
            "Welcome to GreenGauge API"
    }
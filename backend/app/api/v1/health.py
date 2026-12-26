import logging

from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pymongo.errors import PyMongoError

router = APIRouter(tags=["Health"])
logger = logging.getLogger(__name__)


@router.get("/health", summary="Check API availability")
async def health() -> dict[str, object]:
    return {
        "success": True,
        "message": "Rudrants API is running.",
        "data": {"status": "ok"},
        "meta": None,
    }


@router.get("/health/ready", response_model=None, summary="Check API and database readiness")
async def readiness(request: Request) -> dict[str, object] | JSONResponse:
    database = getattr(request.app.state, "database", None)
    if database is None:
        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "message": "The database is not ready.",
                "error": {"code": "DATABASE_UNAVAILABLE"},
                "meta": None,
            },
        )

    try:
        await database.command("ping")
    except PyMongoError:
        logger.warning("Database readiness check failed.")
        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "message": "The database is not ready.",
                "error": {"code": "DATABASE_UNAVAILABLE"},
                "meta": None,
            },
        )

    return {
        "success": True,
        "message": "The API and database are ready.",
        "data": {"status": "ready"},
        "meta": None,
    }

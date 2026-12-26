import logging
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from logging.config import dictConfig

from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.asynchronous.mongo_client import AsyncMongoClient
from starlette.exceptions import HTTPException as StarletteHTTPException
from starlette.requests import Request

from app.api.v1.router import api_router
from app.core.config import Settings, get_settings
from app.database.connection import connect_database

logger = logging.getLogger(__name__)

dictConfig(
    {
        "version": 1,
        "disable_existing_loggers": False,
        "formatters": {
            "standard": {
                "format": "%(asctime)s %(levelname)s %(name)s %(message)s",
            }
        },
        "handlers": {
            "console": {
                "class": "logging.StreamHandler",
                "formatter": "standard",
            }
        },
        "root": {"level": "INFO", "handlers": ["console"]},
    }
)


def create_app(app_settings: Settings | None = None) -> FastAPI:
    configured = app_settings or get_settings()

    @asynccontextmanager
    async def lifespan(application: FastAPI) -> AsyncIterator[None]:
        client, database = await connect_database(configured)
        application.state.mongo_client = client
        application.state.database = database
        try:
            yield
        finally:
            await client.close()

    application = FastAPI(
        title=configured.app_name,
        version="0.1.0",
        description="Rudrants multi-portal business platform API.",
        lifespan=lifespan,
    )
    application.add_middleware(
        CORSMiddleware,
        allow_origins=configured.cors_origin_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type"],
    )
    application.include_router(api_router, prefix=configured.api_prefix)

    @application.exception_handler(StarletteHTTPException)
    async def http_error_handler(request: Request, error: StarletteHTTPException) -> JSONResponse:
        message = error.detail if isinstance(error.detail, str) else "The request could not be completed."
        return JSONResponse(
            status_code=error.status_code,
            headers=error.headers,
            content={
                "success": False,
                "message": message,
                "error": {"code": (error.headers or {}).get("X-Error-Code", "HTTP_ERROR")},
                "meta": None,
            },
        )

    @application.exception_handler(RequestValidationError)
    async def validation_error_handler(request: Request, error: RequestValidationError) -> JSONResponse:
        details = {
            ".".join(str(part) for part in item["loc"]): item["msg"]
            for item in error.errors()
        }
        return JSONResponse(
            status_code=422,
            content={
                "success": False,
                "message": "Request validation failed.",
                "error": {"code": "VALIDATION_ERROR", "details": details},
                "meta": None,
            },
        )

    @application.exception_handler(Exception)
    async def unexpected_error_handler(request: Request, error: Exception) -> JSONResponse:
        logger.exception("Unhandled API error.")
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": "The server could not complete this request.",
                "error": {"code": "INTERNAL_SERVER_ERROR"},
                "meta": None,
            },
        )

    return application


app = create_app()

__all__ = ["AsyncDatabase", "AsyncMongoClient", "app"]

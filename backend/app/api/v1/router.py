from fastapi import APIRouter

from app.api.v1.activity import router as activity_router
from app.api.v1.auth import router as auth_router
from app.api.v1.documents import router as documents_router
from app.api.v1.health import router as health_router
from app.api.v1.inquiries import router as inquiries_router
from app.api.v1.portal_data import router as portal_data_router
from app.api.v1.recruitment import router as recruitment_router

api_router = APIRouter()
api_router.include_router(health_router)
api_router.include_router(auth_router)
api_router.include_router(portal_data_router)
api_router.include_router(activity_router)
api_router.include_router(inquiries_router)
api_router.include_router(recruitment_router)
api_router.include_router(documents_router)

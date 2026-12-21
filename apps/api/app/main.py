from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.modules.auth import router as auth_router
from app.modules.company import router as company_router
from app.modules.mentor import router as mentor_router
from app.modules.student import router as student_router


def create_app() -> FastAPI:
    """Create and configure the ProjectBridge FastAPI application."""
    settings = get_settings()
    application = FastAPI(title=settings.app_name, version="0.1.0")

    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @application.get("/health", tags=["health"])
    def health() -> dict[str, str]:
        """Return overall service health status."""
        return {
            "status": "ok",
            "service": settings.app_name,
            "environment": settings.environment,
        }

    application.include_router(auth_router)
    application.include_router(company_router)
    application.include_router(mentor_router)
    application.include_router(student_router)

    return application


app = create_app()

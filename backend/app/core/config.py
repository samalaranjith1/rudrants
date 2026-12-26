from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Rudrants API"
    api_prefix: str = "/api/v1"
    mongodb_url: str = "mongodb://localhost:27017/"
    mongodb_database: str = Field(default="rudrants", validation_alias="MONGODB_DATABASE")
    cors_origins: str = "http://localhost:8443,http://localhost:5173"
    access_token_expire_minutes: int = Field(default=30, ge=5, le=1440)

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()

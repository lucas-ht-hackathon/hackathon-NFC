"""Configuration settings for orchestrator service."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # API Configuration
    api_host: str = "0.0.0.0"
    api_port: int = 8000

    # Service URLs
    legal_info_service_url: str = "http://legal-information-retrieval:8000"
    extraction_service_url: str = "http://information-extractor:8000"
    document_filler_service_url: str = "http://document-filler:8000"


settings = Settings()

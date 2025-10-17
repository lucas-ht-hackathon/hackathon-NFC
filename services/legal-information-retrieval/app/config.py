from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # API Configuration
    api_host: str = "0.0.0.0"
    api_port: int = 8000

    # INSEE API Configuration
    insee_api_url: str = "https://api.insee.fr/api-sirene/3.11"
    insee_api_key: str


settings = Settings()

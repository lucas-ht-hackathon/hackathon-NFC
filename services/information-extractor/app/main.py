from __future__ import annotations

import logging
import os

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.clients.mongo import close_mongo, init_mongo
from app.extractions.extractor import extract_from_directory


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


app = FastAPI(
    title="Information Extractor API",
    description="Extract structured information from documents in MinIO",
    version="0.1.0",
)


class ExtractRequest(BaseModel):
    directory: str = Field(default="", description="Directory path in bucket")


class ExtractResponse(BaseModel):
    success: bool
    message: str | None = None
    data: dict | None = None


@app.on_event("startup")
def startup_event() -> None:
    init_mongo(app)
    logger.info("Application started")


@app.on_event("shutdown")
def shutdown_event() -> None:
    close_mongo(app)
    logger.info("Application shutdown")


@app.get("/")
def read_root() -> dict[str, str]:
    return {
        "service": "Information Extractor",
        "status": "running",
        "version": "0.1.0",
    }


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "healthy"}


@app.post("/extract", response_model=ExtractResponse)
def extract(request: ExtractRequest) -> ExtractResponse:
    try:
        extraction = extract_from_directory(
            directory=request.directory,
        )

        return ExtractResponse(
            success=extraction.success,
            message=extraction.message,
            data=extraction.extraction.model_dump() if extraction.extraction else None,
        )
    except Exception as e:
        logger.error(f"Error extracting: {e}")
        raise HTTPException(status_code=500, detail=str(e)) from e


if __name__ == "__main__":
    import uvicorn

    port = int(os.environ.get("PORT", "8000"))
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=port,
        reload=True,
    )

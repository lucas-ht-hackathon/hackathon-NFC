from __future__ import annotations

import logging
import os

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.saving import fill_and_save_pdf


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


app = FastAPI(
    title="Document Filler API",
    description="Fill out PDF forms programmatically",
    version="0.1.0",
)


class ExtractRequest(BaseModel):
    values: dict[str, str] = Field(..., description="Values to fill in the PDF form")


class ExtractResponse(BaseModel):
    success: bool
    message: str | None = None
    path: str | None = None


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


@app.post("/generate", response_model=ExtractResponse)
def extract(request: ExtractRequest) -> ExtractResponse:
    try:
        path = fill_and_save_pdf(request.values)

        return ExtractResponse(
            success=True,
            message="PDF form filled successfully",
            path=path,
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

import os

from openai import OpenAI


_client: OpenAI | None = None


def get_openai_client() -> OpenAI:
    global _client
    if _client is None:
        _client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY", ""))
    return _client


def get_openai_model() -> str:
    return os.environ.get("OPENAI_MODEL", "gpt-5-mini-2025-08-07")

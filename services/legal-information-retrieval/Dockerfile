FROM debian:12-slim AS build

RUN apt-get update && \
    apt-get install --no-install-suggests --no-install-recommends --yes \
    python3-venv gcc libpython3-dev make libtool automake

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

ENV UV_COMPILE_BYTECODE=1
ENV UV_NO_CACHE=1

FROM build AS build-venv

COPY pyproject.toml uv.lock /
RUN uv sync --frozen --no-dev

FROM build-venv

COPY --from=build-venv /.venv /.venv
COPY . /app

WORKDIR /app

ENV PATH="/.venv/bin:$PATH"
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

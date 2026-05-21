FROM python:3.14-slim

ENV PYTHONUNBUFFERED=1

WORKDIR /app

RUN apt-get update && apt-get install -y postgresql-client && rm -rf /var/lib/apt/lists/*

COPY ./backend/pyproject.toml /app/backend/
WORKDIR /app/backend

RUN pip install --no-cache-dir -e .

COPY ./backend/app /app/backend/app
COPY ./backend/alembic.ini /app/backend/
COPY ./backend/scripts /app/backend/scripts

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

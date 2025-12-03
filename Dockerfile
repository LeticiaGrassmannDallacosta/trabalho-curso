FROM python:3.11-slim
RUN apt-get update && apt-get install -y --no-install-recommends libgomp1 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
ENV PORT 8080
EXPOSE 8080
# Gunicorn will import module 'main' and use the server exposed as app.server
CMD exec gunicorn --bind :$PORT --workers 2 --threads 4 --timeout 0 main:app.server

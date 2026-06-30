from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import metrics_collection, logs_collection
from datetime import datetime

app = FastAPI(
    title="OmniLog API",
    description="Centralized Server Health & Log Aggregator",
    version="1.0"
)

# CORS Fix
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "status": "running",
        "project": "OmniLog"
    }

@app.post("/metrics")
def add_metric(data: dict):

    data["timestamp"] = datetime.utcnow()

    metrics_collection.insert_one(data)

    return {
        "message": "Metric stored successfully"
    }

@app.post("/logs")
def add_log(data: dict):

    data["timestamp"] = datetime.utcnow()

    logs_collection.insert_one(data)

    return {
        "message": "Log stored successfully"
    }

@app.get("/metrics")
def get_metrics():

    data = list(
        metrics_collection.find({}, {"_id": 0})
        .sort("timestamp", -1)
        .limit(20)
    )

    return data

@app.get("/logs")
def get_logs():

    data = list(
        logs_collection.find({}, {"_id": 0})
        .sort("timestamp", -1)
        .limit(50)
    )

    return data
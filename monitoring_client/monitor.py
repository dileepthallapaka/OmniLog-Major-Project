import psutil
import requests
import time
print("Monitor Started")

API_URL = "http://127.0.0.1:8000/metrics"

while True:

    payload = {
        "server_name": "Local Server",
        "cpu_usage": psutil.cpu_percent(),
        "ram_usage": psutil.virtual_memory().percent,
        "disk_usage": psutil.disk_usage('/').percent
    }

    try:
        requests.post(API_URL, json=payload)
        print("Data Sent:", payload)

    except Exception as e:
        print("Error:", e)

    time.sleep(3)
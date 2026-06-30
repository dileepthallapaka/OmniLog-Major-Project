from pydantic import BaseModel

class Metric(BaseModel):
    server_name: str
    cpu_usage: float
    ram_usage: float
    disk_usage: float


class Log(BaseModel):
    server_name: str
    log_level: str
    message: str
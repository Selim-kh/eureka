import os
from contextlib import asynccontextmanager

import py_eureka_client.eureka_client as eureka_client
from fastapi import FastAPI

PORT = int(os.getenv("PORT", "8084"))
EUREKA_SERVER = os.getenv("EUREKA_SERVER", "http://localhost:8761/eureka")


@asynccontextmanager
async def lifespan(app: FastAPI):
    await eureka_client.init_async(
        eureka_server=EUREKA_SERVER,
        app_name="notification",
        instance_port=PORT,
        instance_ip="127.0.0.1",
        instance_host="127.0.0.1",
    )
    yield
    await eureka_client.stop_async()


app = FastAPI(lifespan=lifespan)


@app.get("/api/notifications/hello")
def hello():
    return {"message": "Hello from NOTIFICATION", "port": PORT}

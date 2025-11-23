import asyncio
import json
from pathlib import Path
from typing import Set

from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Request
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI()

# Global counter and connection management
counter_lock = asyncio.Lock()
counter_value = 0
ws_connections: Set[WebSocket] = set()


@app.get("/")
async def index():
    return FileResponse(BASE_DIR / "static" / "index.html")


@app.get("/api/counter")
async def get_counter():
    return JSONResponse({"value": counter_value})


@app.post("/api/update")
async def update_counter(request: Request):
    global counter_value
    data = await request.json()
    action = data.get("action")
    if action not in ("inc", "dec"):
        return JSONResponse({"error": "invalid action"}, status_code=400)

    async with counter_lock:
        if action == "inc":
            counter_value += 1
        else:
            counter_value -= 1
        new_value = counter_value

    await broadcast_counter(new_value)
    return JSONResponse({"value": new_value})


async def broadcast_counter(value: int):
    if not ws_connections:
        return
    message = json.dumps({"value": value})
    disconnected: Set[WebSocket] = set()
    for ws in set(ws_connections):
        try:
            await ws.send_text(message)
        except Exception:
            disconnected.add(ws)
    for ws in disconnected:
        ws_connections.discard(ws)


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    global counter_value
    await websocket.accept()
    ws_connections.add(websocket)
    try:
        await websocket.send_text(json.dumps({"value": counter_value}))
        while True:
            data = await websocket.receive_text()
            try:
                payload = json.loads(data)
            except Exception:
                continue
            action = payload.get("action")
            if action not in ("inc", "dec"):
                continue
            async with counter_lock:
                if action == "inc":
                    counter_value += 1
                else:
                    counter_value -= 1
                new_value = counter_value
            await broadcast_counter(new_value)
    except WebSocketDisconnect:
        ws_connections.discard(websocket)
    except Exception:
        ws_connections.discard(websocket)


# Mount static files AFTER defining all routes
app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")

from fastapi import FastAPI

app = FastAPI(title="Docker FastAPI Starter")

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Hello from Docker + FastAPI!"}

@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "query": q}

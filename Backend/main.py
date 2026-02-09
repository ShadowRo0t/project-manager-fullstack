from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"Hello": "World"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="[IP_ADDRESS]", port=8000)

# Ejecutar el servidor
# uvicorn main:app --reload

# Probar el servidor
# curl http://localhost:8000



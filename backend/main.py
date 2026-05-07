from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.complaint import router

app = FastAPI()

# -----------------------------
# CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# ROUTES
# -----------------------------
app.include_router(router)

# -----------------------------
# ROOT
# -----------------------------
@app.get("/")
def root():
    return {"message": "Complaint AI Backend Running"}
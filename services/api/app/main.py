from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="SOURCEFORGE AI API",
    version="0.1.0",
    description="API foundation for authorized software project inspection.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "sourceforge-ai-api", "version": "0.1.0"}


@app.get("/api/capabilities")
def capabilities() -> dict[str, object]:
    return {
        "status": "scaffold",
        "available": [],
        "planned": ["apk", "website", "zip", "github", "code-explanation", "project-export"],
        "message": "Analysis engines are not connected yet.",
    }

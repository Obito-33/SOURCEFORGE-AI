# SOURCEFORGE AI API

## Run locally

From this directory:

```bash
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Health check: http://localhost:8000/api/health

API docs: http://localhost:8000/docs

This is an API scaffold only. It does not yet accept or analyze uploaded files.

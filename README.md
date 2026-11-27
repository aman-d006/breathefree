# BreatheFree 🌱

A tobacco cessation web app that helps users track consumption, beat cravings with personalised 2‑minute activities, and view weekly progress reports.

## Tech Stack
- **Backend:** FastAPI + SQLAlchemy 2.0 + PostgreSQL (Supabase)
- **Frontend:** React 19 + Vite + TypeScript + Tailwind CSS + shadcn/ui + Recharts
- **Auth:** JWT (Bearer token)
- **Deploy:** Render (backend) + Vercel (frontend)

## Project Structure
breathefree/
├── backend/
│ ├── venv/
│ ├── app/
│ │ ├── routers/
│ │ ├── models/
│ │ ├── schemas/
│ │ └── utils/
│ ├── requirements.txt
│ └── .env
└── frontend/ 


## Getting Started
### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate    # or venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```



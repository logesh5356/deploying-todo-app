# To-Do Backend (FastAPI + MySQL)

## Setup

1. **MySQL**: create the database and table
   ```bash
   mysql -u root -p < schema.sql
   ```

2. **Python env**
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate   # Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Environment**
   ```bash
   cp .env.example .env
   # edit DATABASE_URL with your MySQL credentials
   export $(cat .env | xargs)   # or use python-dotenv loader
   ```

4. **Run**
   ```bash
   uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
   ```

API will be at `http://localhost:8000`. Docs at `/docs`.

## Endpoints

| Method | Path           | Description           |
|--------|----------------|-----------------------|
| GET    | /tasks         | List all tasks        |
| POST   | /tasks         | Create a task         |
| PUT    | /tasks/{id}    | Update (mark done)    |
| DELETE | /tasks/{id}    | Delete a task         |

## Connect frontend

In the React project root, set:
```
VITE_API_BASE_URL=http://localhost:8000
```
in `.env`, then `npm run dev`.

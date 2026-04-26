"""SQLAlchemy engine + session for MySQL."""
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Read DB credentials from env. Example:
# DATABASE_URL=mysql+pymysql://user:pass@localhost:3306/todo_db
DATABASE_URL = "mysql+pymysql://root:logeshteach%40001@localhost:3306/todo_db"

engine = create_engine(DATABASE_URL, pool_pre_ping=True, future=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

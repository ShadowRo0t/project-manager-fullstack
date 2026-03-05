from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker

# Update the database URL appropriately. User already has postgresql installed.
# Using a generic URL, prompting user to change if needed.
SQLALCHEMY_DATABASE_URL = "postgresql://postgres:postgres@localhost:5432/jiradb"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

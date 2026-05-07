from sqlalchemy import Column, Integer, String
from db.database import engine
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String)
    category = Column(String)
    urgency = Column(String)
    location = Column(String)
    issue = Column(String)
    suggested_action = Column(String)

Base.metadata.create_all(bind=engine)
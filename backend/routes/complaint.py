from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from sqlalchemy.orm import Session

from services.processing import process_complaint
from db.database import SessionLocal
from models.schema import Complaint

router = APIRouter()


# -----------------------------
# DATABASE SESSION
# -----------------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# -----------------------------
# REQUEST MODEL
# -----------------------------
class ComplaintRequest(BaseModel):
    text: str


# -----------------------------
# RESPONSE MODEL
# -----------------------------
class ComplaintResponse(BaseModel):
    id: int

    text: Optional[str] = None
    category: Optional[str] = None
    urgency: Optional[str] = None
    location: Optional[str] = None
    issue: Optional[str] = None
    suggested_action: Optional[str] = None

    class Config:
        from_attributes = True


# -----------------------------
# CREATE COMPLAINT
# -----------------------------
@router.post("/complaint", response_model=ComplaintResponse)
def handle_complaint(
    request: ComplaintRequest,
    db: Session = Depends(get_db)
):

    text = request.text.strip()

    # Empty validation
    if not text:
        raise HTTPException(
            status_code=400,
            detail="Complaint text cannot be empty"
        )

    # AI processing
    result = process_complaint(text)

    print("RAW OUTPUT:", result)

    # Safe DB insertion
    new_entry = Complaint(
        text=text,
        category=result.get("category") or "General",
        urgency=result.get("urgency") or "Medium",
        location=result.get("location") or "Unknown",
        issue=result.get("issue") or text,
        suggested_action=result.get("suggested_action") or "Contact authorities"
    )

    # Save to database
    db.add(new_entry)
    db.commit()
    db.refresh(new_entry)

    return new_entry


# -----------------------------
# GET ALL COMPLAINTS
# -----------------------------
@router.get("/complaints", response_model=List[ComplaintResponse])
def get_complaints(db: Session = Depends(get_db)):

    complaints = (
        db.query(Complaint)
        .order_by(Complaint.id.desc())
        .all()
    )

    return complaints


# -----------------------------
# GET SINGLE COMPLAINT
# -----------------------------
@router.get("/complaints/{complaint_id}", response_model=ComplaintResponse)
def get_complaint(
    complaint_id: int,
    db: Session = Depends(get_db)
):

    complaint = (
        db.query(Complaint)
        .filter(Complaint.id == complaint_id)
        .first()
    )

    if not complaint:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return complaint


# -----------------------------
# GET HIGH PRIORITY
# -----------------------------
@router.get("/complaints/high", response_model=List[ComplaintResponse])
def get_high_priority(db: Session = Depends(get_db)):

    complaints = (
        db.query(Complaint)
        .filter(Complaint.urgency == "High")
        .all()
    )

    return complaints
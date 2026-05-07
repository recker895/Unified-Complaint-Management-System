from db.database import SessionLocal
from models.schema import Complaint
from services.llm_service import call_llm

def process_complaint(text):
    result = call_llm(text)

    db = SessionLocal()

    new_entry = Complaint(
        text=text,
        category=result.get("category"),
        urgency=result.get("urgency"),
        location=result.get("location"),
        issue=result.get("issue"),
        suggested_action=result.get("suggested_action")
    )

    db.add(new_entry)
    db.commit()
    db.close()

    return result
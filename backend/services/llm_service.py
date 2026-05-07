import requests
import json
import re


def call_llm(prompt: str):
    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3",
                "stream": False,
                "prompt": f"""
You are a strict JSON generator.

RULES:
- category MUST be one of:
  ["Waste Management", "Water Supply", "Electricity", "Road Issues", "Public Health"]

- urgency MUST be one of:
  ["Low", "Medium", "High"]

Return ONLY ONE valid JSON object.
NO explanation.

Format:
{{
  "category": "",
  "urgency": "",
  "location": "",
  "issue": "",
  "suggested_action": ""
}}

Complaint:
{prompt}
"""
            },
            timeout=30
        )

        data = response.json()
        raw_output = data.get("response", "")

        print("RAW OUTPUT:\n", raw_output)

        # 🔥 STEP 1: Extract JSON safely
        match = re.search(r'\{.*?\}', raw_output, re.DOTALL)

        if not match:
            return {"error": "No JSON found", "raw_output": raw_output}

        json_str = match.group(0)

        # 🔥 STEP 2: Clean string
        json_str = json_str.strip()
        json_str = json_str.replace('\\"', '"')
        json_str = json_str.replace("\n", " ")

        # 🔥 STEP 3: Parse JSON
        try:
            result = json.loads(json_str)
        except Exception as e:
            return {
                "error": "JSON parsing failed",
                "raw_output": raw_output,
                "cleaned_json": json_str,
                "details": str(e)
            }

        # 🔥 STEP 4: Enforce strict rules
        valid_categories = [
            "Waste Management",
            "Water Supply",
            "Electricity",
            "Road Issues",
            "Public Health"
        ]

        valid_urgency = ["Low", "Medium", "High"]

        # Normalize values
        category = result.get("category", "").strip()
        urgency = result.get("urgency", "").strip()

        if category not in valid_categories:
            category = "Waste Management"

        if urgency not in valid_urgency:
            urgency = "Medium"

        # 🔥 STEP 5: Final safe output
        return {
            "category": category,
            "urgency": urgency,
            "location": result.get("location", "Unknown").strip() or "Unknown",
            "issue": result.get("issue", prompt).strip() or prompt,
            "suggested_action": result.get("suggested_action", "Contact local authorities").strip() or "Contact local authorities"
        }

    except Exception as e:
        return {"error": str(e)}
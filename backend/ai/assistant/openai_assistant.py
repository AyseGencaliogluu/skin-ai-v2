import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def generate_openai_comment(skin_analysis, user_profile, routine_recommendations):
    if not os.getenv("OPENAI_API_KEY"):
        return None

    prompt = f"""
You are an AI skincare assistant. Give a friendly, clear, non-medical skincare explanation in Turkish.

Skin analysis:
{skin_analysis}

User profile:
{user_profile}

Routine recommendations:
{routine_recommendations}

Rules:
- Do not claim medical diagnosis.
- Mention that this is a visual preliminary analysis.
- Explain model result and concerns simply.
- Give practical morning/evening routine advice.
- Keep it concise but helpful.
"""

    response = client.responses.create(
        model="gpt-4.1-mini",
        input=prompt
    )

    return response.output_text
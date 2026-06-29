import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "llama3.1:8b"

def generate_local_comment(skin_analysis, user_profile, routine_recommendations):
    prompt = f"""
Sen Türkçe konuşan bir AI cilt bakım asistanısın.

Görevin:
- Tıbbi tanı koymadan açıklama yapmak
- Görsel ön analiz olduğunu belirtmek
- Cilt tipi sonucunu sade şekilde açıklamak
- Kızarıklık, kuruluk, yağlılık gibi endişeleri yorumlamak
- Sabah ve akşam rutinini kısa ve pratik anlatmak
- Ürün markası önermemek
- En fazla 2 kısa paragraf yazmak
- Saçma, alakasız veya uydurma ifade kullanmamak
-Sadece Türkçe yaz. "Cilt" kelimesini kullan. "Çift", "gübrek", "samur", "yaftalı" gibi alakasız kelimeler kullanma.

Cilt analizi:
{skin_analysis}

Kullanıcı profili:
{user_profile}

Rutin önerileri:
{routine_recommendations}

Türkçe, doğal ve güvenli bir açıklama yaz.
"""

    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False
            },
            timeout=120
        )

        response.raise_for_status()
        data = response.json()

        return data.get("response", "").strip()

    except Exception as e:
        print("Local LLM error:", e)
        return None
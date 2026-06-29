from werkzeug.security import generate_password_hash, check_password_hash
from database.db import get_connection
from ai.assistant.local_llm_assistant import generate_local_comment
from flask import Flask, request, jsonify
import os
from werkzeug.utils import secure_filename

from ai.face_detection.yolo_face_detector import detect_face
from ai.face_detection.crop_face import crop_face
from ai.skin_classifier.skin_analyzer import analyze_skin
from ai.assistant.assistant_comment import generate_assistant_comment
from recommendation.routine_recommender import generate_recommendations
from recommendation.routine_scheduler import create_am_pm_routine


app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Skin AI V2 Backend çalışıyor.",
        "status": "success"
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy"
    })


@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return jsonify({
            "success": False,
            "message": "Lütfen ad soyad, e-posta ve şifre alanlarını doldurun."
        }), 400

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM users WHERE email = ?", (email,))
    existing_user = cursor.fetchone()

    if existing_user:
        conn.close()
        return jsonify({
            "success": False,
            "message": "Bu e-posta adresi zaten kayıtlı."
        }), 409

    password_hash = generate_password_hash(password)

    cursor.execute("""
        INSERT INTO users (name, email, password_hash)
        VALUES (?, ?, ?)
    """, (name, email, password_hash))

    user_id = cursor.lastrowid
    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Kayıt başarılı.",
        "user": {
            "id": user_id,
            "name": name,
            "email": email
        }
    })


@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({
            "success": False,
            "message": "Lütfen e-posta ve şifre alanlarını doldurun."
        }), 400

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, name, email, password_hash
        FROM users
        WHERE email = ?
    """, (email,))

    user = cursor.fetchone()
    conn.close()

    if not user:
        return jsonify({
            "success": False,
            "message": "Bu e-posta adresiyle kayıtlı kullanıcı bulunamadı."
        }), 404

    if not check_password_hash(user["password_hash"], password):
        return jsonify({
            "success": False,
            "message": "Şifre hatalı. Lütfen tekrar deneyin."
        }), 401

    return jsonify({
        "success": True,
        "message": "Giriş başarılı.",
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"]
        }
    })


@app.route("/analyze", methods=["POST"])
def analyze():
    print("ANALYZE ENDPOINT CALLED")

    if "image" not in request.files:
        return jsonify({"error": "Fotoğraf dosyası gönderilmedi."}), 400

    image = request.files["image"]

    if image.filename == "":
        return jsonify({"error": "Dosya adı boş."}), 400

    filename = secure_filename(image.filename)
    image_path = os.path.join(UPLOAD_FOLDER, filename)
    image.save(image_path)

    user_profile = {
        "age": request.form.get("age"),
        "gender": request.form.get("gender"),
        "skin_sensitivity": request.form.get("skin_sensitivity"),
        "pregnancy": request.form.get("pregnancy"),
        "main_goal": request.form.get("main_goal")
    }

    user_id = request.form.get("user_id")

    face_result = detect_face(image_path)

    cropped_face_path = None
    skin_result = {
        "success": False,
        "error": "Cilt analizi çalıştırılamadı."
    }

    if face_result.get("success") == True:
        cropped_face_path = crop_face(image_path, face_result["face_box"])

        if cropped_face_path is not None:
            skin_result = analyze_skin(cropped_face_path)

    routine_recommendations = generate_recommendations(skin_result, user_profile)
    routine_schedule = create_am_pm_routine(routine_recommendations)

    rule_based_comment = generate_assistant_comment(skin_result, user_profile)

    ai_comment = generate_local_comment(
        skin_result,
        user_profile,
        routine_recommendations
    )

    assistant_comment = rule_based_comment
    experimental_llm_comment = ai_comment

    confidence = None
    try:
        confidence = skin_result.get("model_prediction", {}).get("confidence")
    except Exception:
        confidence = None

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO analyses (
            user_id,
            image_path,
            cropped_face_path,
            skin_type,
            confidence,
            assistant_comment
        )
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        user_id,
        image_path,
        cropped_face_path,
        skin_result.get("skin_type"),
        confidence,
        assistant_comment
    ))

    analysis_id = cursor.lastrowid

    conn.commit()
    conn.close()

    result = {
        "analysis_id": analysis_id,
        "user_id": user_id,
        "user_profile": user_profile,
        "message": "Fotoğraf başarıyla yüklendi.",
        "image_path": image_path,
        "cropped_face": cropped_face_path,
        "face_detection": face_result,
        "routine_schedule": routine_schedule,
        "skin_analysis": skin_result,
        "routine_recommendations": routine_recommendations,
        "assistant_comment": assistant_comment,
        "experimental_llm_comment": experimental_llm_comment,
    }

    return jsonify(result)


@app.route("/analyses", methods=["GET"])
def get_analyses():
    user_id = request.args.get("user_id")

    conn = get_connection()
    cursor = conn.cursor()

    if user_id:
        cursor.execute("""
            SELECT id, user_id, image_path, cropped_face_path, skin_type, confidence, assistant_comment, created_at
            FROM analyses
            WHERE user_id = ?
            ORDER BY created_at DESC
        """, (user_id,))
    else:
        cursor.execute("""
            SELECT id, user_id, image_path, cropped_face_path, skin_type, confidence, assistant_comment, created_at
            FROM analyses
            ORDER BY created_at DESC
        """)

    rows = cursor.fetchall()
    conn.close()

    analyses = []
    for row in rows:
        analyses.append({
            "id": row["id"],
            "user_id": row["user_id"],
            "image_path": row["image_path"],
            "cropped_face_path": row["cropped_face_path"],
            "skin_type": row["skin_type"],
            "confidence": row["confidence"],
            "assistant_comment": row["assistant_comment"],
            "created_at": row["created_at"]
        })

    return jsonify({
        "success": True,
        "message": "Analiz geçmişi başarıyla getirildi.",
        "analyses": analyses
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False, use_reloader=False)
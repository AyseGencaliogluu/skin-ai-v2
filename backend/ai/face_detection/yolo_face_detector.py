import cv2
from ultralytics import YOLO

model = YOLO("models/yolov8n-face-lindevs.pt")

def detect_face(image_path):
    image = cv2.imread(image_path)

    if image is None:
        return {
            "success": False,
            "error": "Image could not be read"
        }

    results = model(image)

    faces = []

    for result in results:
        for box in result.boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0])
            confidence = float(box.conf[0])

            faces.append({
                "box": [x1, y1, x2, y2],
                "confidence": confidence
            })

    if len(faces) == 0:
        return {
            "success": False,
            "error": "No face detected"
        }

    largest_face = max(
        faces,
        key=lambda f: (f["box"][2] - f["box"][0]) * (f["box"][3] - f["box"][1])
    )

    return {
        "success": True,
        "face_box": largest_face["box"],
        "confidence": largest_face["confidence"]
    }
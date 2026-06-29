import cv2
import os
import time

def crop_face(image_path, face_box):
    image = cv2.imread(image_path)

    if image is None:
        return None

    x1, y1, x2, y2 = face_box

    face_width = x2 - x1
    face_height = y2 - y1

    # Dengeli margin
    margin_x = int(face_width * 0.18)
    margin_top = int(face_height * 0.28)
    margin_bottom = int(face_height * 0.18)

    new_x1 = max(0, x1 - margin_x)
    new_y1 = max(0, y1 - margin_top)
    new_x2 = min(image.shape[1], x2 + margin_x)
    new_y2 = min(image.shape[0], y2 + margin_bottom)

    face_crop = image[new_y1:new_y2, new_x1:new_x2]

    os.makedirs("uploads/crops", exist_ok=True)

    cropped_path = f"uploads/crops/cropped_face_{int(time.time())}.jpg"

    cv2.imwrite(cropped_path, face_crop)

    return cropped_path
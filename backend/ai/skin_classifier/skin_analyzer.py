from ai.skin_classifier.skin_model_predictor import predict_skin_type
import cv2
import numpy as np

def analyze_skin(cropped_face_path):
    image = cv2.imread(cropped_face_path)

    if image is None:
        return {
            "success": False,
            "error": "Cropped face image could not be read"
        }

    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    brightness = float(np.mean(image_rgb))
    texture = float(np.std(image_rgb))

    red_channel = np.mean(image_rgb[:, :, 0])
    green_channel = np.mean(image_rgb[:, :, 1])
    redness = float(red_channel / (green_channel + 1e-6))

    if brightness > 150 and texture < 55:
        skin_type = "normal"
    elif brightness > 140 and redness > 1.10:
        skin_type = "sensitive_or_redness_prone"
    elif texture > 65:
        skin_type = "oily_or_textured"
    elif brightness < 105:
        skin_type = "dry_or_dull"
    else:
        skin_type = "combination"

    concerns = []

    if redness > 1.12:
        concerns.append("redness")

    if texture > 65:
        concerns.append("texture_irregularity")

    if brightness < 110:
        concerns.append("dullness")

    model_prediction = predict_skin_type(cropped_face_path)

    # return {
    #     "success": True,
    #     "skin_type": skin_type,
    #     "metrics": {
    #         "brightness": round(brightness, 2),
    #         "texture": round(texture, 2),
    #         "redness": round(redness, 2)
    #     },
    #     "concerns": concerns
    # }
    return {
    "success": True,
    "skin_type": model_prediction["predicted_skin_type"],
    "model_prediction": model_prediction,
    "heuristic_skin_type": skin_type,
    "metrics": {
        "brightness": round(brightness, 2),
        "texture": round(texture, 2),
        "redness": round(redness, 2)
    },
    "concerns": concerns
    }
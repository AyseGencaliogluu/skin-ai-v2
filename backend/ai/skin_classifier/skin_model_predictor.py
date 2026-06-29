import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing import image
from tensorflow.keras.applications.efficientnet import preprocess_input

MODEL_PATH = "models/skin_type_efficientnet.h5"

model = tf.keras.models.load_model(MODEL_PATH)

class_names = {
    0: "combination",
    1: "dry",
    2: "normal",
    3: "oily"
}

def predict_skin_type(image_path):
    img = image.load_img(image_path, target_size=(224, 224))
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)

    img_array = preprocess_input(img_array)

    predictions = model.predict(img_array)

    predicted_index = int(np.argmax(predictions[0]))
    confidence = float(np.max(predictions[0]))

    return {
        "predicted_skin_type": class_names[predicted_index],
        "confidence": round(confidence, 4),
        "probabilities": {
            class_names[i]: round(float(predictions[0][i]), 4)
            for i in range(len(class_names))
        }
    }
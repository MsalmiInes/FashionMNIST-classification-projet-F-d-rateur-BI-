import tensorflow as tf
import numpy as np
import os

CLASS_NAMES = [
    "T-shirt/top", "Trouser", "Pullover", "Dress", "Coat",
    "Sandal", "Shirt", "Sneaker", "Bag", "Ankle boot"
]

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "models", "fashionmnist_best_model.h5")

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"❌ Modèle introuvable : {MODEL_PATH}")

print(f"📂 Chargement du modèle depuis : {MODEL_PATH}")

model = tf.keras.models.load_model(MODEL_PATH)

def predict_image(image_array: np.ndarray):
    """
    image_array: (28, 28)
    return: (int, str, float)
    """

    image_array = image_array.reshape(1, 28, 28, 1)

    predictions = model.predict(image_array)
    class_id = int(np.argmax(predictions))
    confidence = float(np.max(predictions))
    class_name = CLASS_NAMES[class_id]

    return class_id, class_name, confidence
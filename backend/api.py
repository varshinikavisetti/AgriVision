from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from PIL import Image
import numpy as np

app = Flask(__name__)
CORS(app)

# Load trained model
model = tf.keras.models.load_model("plant_disease_model.h5")

# Load class names saved during training
with open("class_names.txt", "r") as f:
    class_names = [line.strip() for line in f.readlines()]

def preprocess(img):
    img = img.resize((224, 224))
    img = np.array(img) / 255.0
    img = np.expand_dims(img, axis=0)
    return img

@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    img = Image.open(file.stream).convert("RGB")
    x = preprocess(img)

    preds = model.predict(x)[0]
    idx = int(np.argmax(preds))
    confidence = float(preds[idx])

    disease = class_names[idx]

    # Simple tips (we can later customize per disease)
    tips = "Remove infected leaves and use recommended fungicide."

    return jsonify({
        "disease": disease,
        "confidence": round(confidence * 100, 2),
        "tips": tips
    })

if __name__ == "__main__":
    app.run(port=5000, debug=True)

from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
from PIL import Image
import numpy as np

from api.model_loader import predict_image

app = FastAPI(
    title="FashionMNIST API",
    description="API de classification d’images de vêtements",
    version="1.0"
)

from fastapi.middleware.cors import CORSMiddleware

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "FashionMNIST API is running"}

@app.get("/health")
def health():
    return {"status": "OK"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        image = Image.open(file.file).convert("L")
        image = image.resize((28, 28))

        image_array = np.array(image) / 255.0

        if image_array.shape != (28, 28):
            raise ValueError(f"Shape incorrecte : {image_array.shape}")

        class_id, class_name, confidence = predict_image(image_array)

        return {
            "predicted_class_id": class_id,
            "predicted_class_name": class_name,
            "confidence": confidence
        }

    except Exception as e:
        return JSONResponse(
            status_code=400,
            content={"error": str(e)}
        )
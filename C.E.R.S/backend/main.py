from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
import os

from routes.image_routes import router as image_router
from routes.audio_routes import router as audio_router

app = FastAPI(title="Cat Emotion Recognition API")

print("🔥 MAIN.PY LOADED SUCCESSFULLY 🔥")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

image_model = None
audio_model = None

@app.on_event("startup")
def load_models():
    global image_model, audio_model

    try:
        print("⏳ Loading Image Model...")
        image_model = tf.keras.models.load_model("models/image_model.keras")
        print("✅ Image Model Loaded")

        print("⏳ Loading Audio Model...")
        audio_model = tf.keras.models.load_model("models/audio_model.keras")
        print("✅ Audio Model Loaded")

        # Attach models to routers
        image_router.model = image_model
        audio_router.model = audio_model

    except Exception as e:
        print("❌ MODEL LOADING FAILED:", str(e))


# Register routes
app.include_router(image_router)
app.include_router(audio_router)

@app.get("/")
def root():
    return {"message": "Cat Emotion API running successfully"}

@app.get("/health")
def health():
    return {
        "status": "ok",
        "image_model_loaded": image_model is not None,
        "audio_model_loaded": audio_model is not None
    }

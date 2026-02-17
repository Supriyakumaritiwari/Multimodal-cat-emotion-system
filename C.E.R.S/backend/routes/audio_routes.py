# Audio prediction routes
from fastapi import APIRouter, UploadFile, File
from utils.audio_preprocess import predict_audio_emotion

router = APIRouter()

@router.post("/predict-audio")
async def predict_audio(file: UploadFile = File(...)):
    content = await file.read()
    return predict_audio_emotion(content, router.model)

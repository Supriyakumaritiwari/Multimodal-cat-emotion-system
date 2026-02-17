# Image prediction routes
from fastapi import APIRouter, UploadFile, File
from utils.image_preprocess import predict_image_emotion

router = APIRouter()

@router.post("/predict-image")
async def predict_image(file: UploadFile = File(...)):
    content = await file.read()
    return predict_image_emotion(content, router.model)

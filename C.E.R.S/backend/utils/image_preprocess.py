import numpy as np
import cv2

IMAGE_LABELS = ["Happy", "Sad", "Angry", "Scared"]

def predict_image_emotion(file_bytes, model):
    nparr = np.frombuffer(file_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    img = cv2.resize(img, (224, 224)) / 255.0

    img = np.expand_dims(img, axis=0)
    pred = model.predict(img)[0]  # Get first prediction
    
    # Get both label and confidence
    predicted_index = np.argmax(pred)
    confidence = float(pred[predicted_index])  # Convert to float for JSON
    emotion = IMAGE_LABELS[predicted_index]
    
    return {
        "emotion": emotion,
        "confidence": confidence
    }

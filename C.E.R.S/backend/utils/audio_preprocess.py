import numpy as np
import librosa
import io
from sklearn.preprocessing import LabelEncoder

AUDIO_LABELS = ["Angry", "Happy", "Sad", "Scared"]

encoder = LabelEncoder()
encoder.fit(AUDIO_LABELS)

def predict_audio_emotion(file_bytes, model, max_len=100, n_mfcc=40):
    y, sr = librosa.load(io.BytesIO(file_bytes), sr=16000)
    mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=n_mfcc).T

    if mfcc.shape[0] < max_len:
        mfcc = np.pad(mfcc, ((0, max_len - mfcc.shape[0]), (0, 0)))
    else:
        mfcc = mfcc[:max_len]

    mfcc = np.expand_dims(mfcc, axis=0)
    pred = model.predict(mfcc)[0]  # Get first prediction
    
    # Get both label and confidence
    predicted_index = np.argmax(pred)
    confidence = float(pred[predicted_index])  # Convert to float for JSON
    emotion = encoder.inverse_transform([predicted_index])[0]
    
    return {
        "emotion": emotion,
        "confidence": confidence
    }

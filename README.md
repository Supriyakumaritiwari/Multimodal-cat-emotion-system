# C.E.R.S.AI - Cat Emotion Recognition System

An AI-powered system that recognizes cat emotions through both image and audio analysis using deep learning models.

## 🐱 Project Overview

C.E.R.S.AI is a full-stack web application that uses machine learning to analyze cat emotions from:
- **Images**: Facial expression analysis using CNN
- **Audio**: Meow sound analysis using audio processing

## 🏗️ Architecture

The project consists of:

### Backend (FastAPI)
- **Framework**: FastAPI with Python
- **ML Library**: TensorFlow/Keras
- **Features**: 
  - RESTful API endpoints
  - CORS middleware for frontend integration
  - Model loading and inference
  - Health check endpoints

### Frontend (React)
- **Framework**: React with Vite
- **Styling**: Modern UI with animations
- **Features**:
  - File upload interface
  - Real-time emotion prediction
  - Responsive design

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Place your trained models in the `backend/models/` directory:
- `image_model.keras` (for image emotion recognition)
- `audio_model.keras` (for audio emotion recognition)

6. Run the backend server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📁 Project Structure

```
C.E.R.S.AI/
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── requirements.txt        # Python dependencies
│   ├── models/                 # ML model files
│   ├── routes/                 # API route handlers
│   │   ├── image_routes.py     # Image processing routes
│   │   └── audio_routes.py     # Audio processing routes
│   ├── utils/                  # Utility functions
│   │   ├── image_preprocess.py # Image preprocessing
│   │   └── audio_preprocess.py # Audio preprocessing
│   └── .env                    # Environment variables
├── frontend/
│   ├── src/                    # React source code
│   ├── public/                 # Static assets
│   ├── package.json            # Node.js dependencies
│   └── vite.config.js          # Vite configuration
├── .gitignore                  # Git ignore file
└── README.md                   # This file
```

## 🔧 API Endpoints

### Health Check
- `GET /` - Basic API status
- `GET /health` - Detailed health check with model status

### Image Analysis
- `POST /predict/image` - Upload image for emotion prediction

### Audio Analysis  
- `POST /predict/audio` - Upload audio for emotion prediction

## 🤖 Model Requirements

The system expects two pre-trained models:

### Image Model (`image_model.keras`)
- Input: Image data (preprocessed to required dimensions)
- Output: Emotion classification probabilities
- Framework: TensorFlow/Keras

### Audio Model (`audio_model.keras`)
- Input: Audio feature data (MFCC, spectrograms, etc.)
- Output: Emotion classification probabilities
- Framework: TensorFlow/Keras

## 🛠️ Development

### Adding New Features
1. Backend: Add new routes in the `routes/` directory
2. Frontend: Create components in the `frontend/src/` directory
3. Models: Update model loading logic in `main.py`

### Environment Variables
Create a `.env` file in the backend directory:
```
# Add your environment variables here
DEBUG=True
PORT=8000
```

## 📝 Dependencies

### Backend
- FastAPI - Web framework
- TensorFlow - Machine learning
- scikit-learn - Data processing
- uvicorn - ASGI server
- python-multipart - File upload support

### Frontend
- React 19 - UI framework
- Vite - Build tool
- React Router - Navigation
- Framer Motion - Animations
- React Icons - Icon library

## 🐛 Troubleshooting

### Common Issues

1. **Model Loading Errors**
   - Ensure model files are in `backend/models/`
   - Check model file names match exactly

2. **CORS Issues**
   - Backend allows all origins in development
   - Update CORS settings for production

3. **Frontend Build Issues**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or support, please open an issue on GitHub.

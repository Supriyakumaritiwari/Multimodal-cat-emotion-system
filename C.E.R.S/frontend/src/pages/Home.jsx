import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

import slider1 from "../assets/slider/slider1.jpg";
import slider2 from "../assets/slider/slider2.jpg";
import slider3 from "../assets/slider/slider3.jpg";
import slider4 from "../assets/slider/slider4.jpg";
import meowMoodImg from "../assets/meow-mood-right.jpg"; // ✅ Import new image
import FeedbackPopup from "../components/FeedbackPopup"; // ✅ Import FeedbackPopup

const Home = () => {
  const [imageFile, setImageFile] = useState(null);
  const [audioFile, setAudioFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);


  const canvasRef = useRef(null);
  const audioRef = useRef(null);

  /* ===== AUDIO WAVEFORM DRAW ===== */
  useEffect(() => {
    if (!audioFile) return;

    const audio = audioRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;

    const source = audioContext.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(audioContext.destination);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barWidth = (canvas.width / bufferLength) * 2.5;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = dataArray[i] / 2;
        ctx.fillStyle = "#7c3aed";
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
        x += barWidth + 1;
      }
    };

    draw();
  }, [audioFile]);

  const handlePredict = async () => {
    console.log("Predict button clicked!");
    console.log("Image file:", imageFile);
    console.log("Audio file:", audioFile);

    if (!imageFile && !audioFile) {
      alert("Please upload an image or audio file first!");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      let imageResult = null;
      let audioResult = null;

      if (imageFile) {
        console.log("Processing image...");
        const formData = new FormData();
        formData.append("file", imageFile);

        console.log("Sending request to: http://localhost:8000/predict-image");
        console.log("FormData contents:", formData.get("file"));

        const res = await fetch("http://localhost:8000/predict-image", {
          method: "POST",
          body: formData,
          mode: 'cors',
        });

        if (!res.ok) {
          throw new Error(`Image prediction failed: ${res.status}`);
        }

        imageResult = await res.json();
        console.log("Image result:", imageResult);
      }

      if (audioFile) {
        console.log("Processing audio...");
        const formData = new FormData();
        formData.append("file", audioFile);

        const res = await fetch("http://localhost:8000/predict-audio", {
          method: "POST",
          body: formData,
          mode: 'cors',
        });

        if (!res.ok) {
          throw new Error(`Audio prediction failed: ${res.status}`);
        }

        audioResult = await res.json();
        console.log("Audio result:", audioResult);
      }

      const finalResult = {
        image: imageResult,
        audio: audioResult,
      };

      console.log("Final result:", finalResult);
      setResult(finalResult);
    } catch (err) {
      console.error("Prediction error:", err);
      console.error("Error details:", {
        name: err.name,
        message: err.message,
        stack: err.stack
      });

      // Check specific error types
      if (err.name === 'TypeError' && err.message.includes('Failed to fetch')) {
        alert("Network Error: Cannot connect to backend.\n\nSolutions:\n1. Check if backend is running (look for '🔥 MAIN.PY LOADED SUCCESSFULLY 🔥')\n2. Try opening http://localhost:8000 in browser\n3. Check if firewall is blocking port 8000\n4. Make sure both backend and frontend are running");
      } else {
        alert("Error predicting emotion: " + err.message + "\n\nCheck browser console (F12) for details");
      }
    } finally {
      setLoading(false);
    }
  };

  const getDominantEmotion = () => {
    if (!result) return null;
    // Prioritize audio emotion if available, else image emotion
    if (result.audio && result.audio.emotion) return result.audio.emotion;
    if (result.image && result.image.emotion) return result.image.emotion;
    return null;
  };

  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (result) {
      setShowPopup(true);
    }
  }, [result]);

  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="hero-section">
        <h1>Understanding Your Cat’s Feelings Through AI</h1>
        <p>AI that listens to your cat’s emotions and expressions</p>

        <div className="slider">
          <img src={slider1} alt="cat" />
          <img src={slider2} alt="cat" />
          <img src={slider3} alt="cat" />
          <img src={slider4} alt="cat" />
        </div>

        <div className="hero-buttons">
          <a href="#emotion" className="btn-primary">
            Find Cat Emotion
          </a>
          <Link to="/bibliography" className="btn-outline">
            Learn More
          </Link>
        </div>
      </section>

      {/* ================= EMOTION SECTION ================= */}
      <section className="emotion-section" id="emotion">
        <h2 className="emotion-title">Emotion Detection</h2>

        <div className="emotion-container">
          {/* IMAGE */}
          <div className="emotion-card">
            <h3>Image Upload</h3>
            <div className="upload-area">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
              />

              {imageFile && (
                <img
                  src={URL.createObjectURL(imageFile)}
                  alt="preview"
                  className="image-preview"
                />
              )}

              <p>Upload a clear cat image</p>
            </div>
          </div>

          {/* AUDIO */}
          <div className="emotion-card">
            <h3>Audio Upload</h3>
            <div className="upload-area">
              <input
                type="file"
                accept="audio/*"
                onChange={(e) => setAudioFile(e.target.files[0])}
              />

              {audioFile && (
                <>
                  <audio
                    ref={audioRef}
                    controls
                    src={URL.createObjectURL(audioFile)}
                    style={{ width: "100%", marginTop: "10px" }}
                  />

                  <canvas
                    ref={canvasRef}
                    width="280"
                    height="80"
                    className="audio-canvas"
                  />
                </>
              )}

              <p>Upload cat sound (meow)</p>
            </div>
          </div>
        </div>

        <button
          className="predict-btn"
          onClick={() => {
            console.log("Button clicked directly!");
            handlePredict();
          }}
          disabled={loading || (!imageFile && !audioFile)}
          style={{
            background: loading || (!imageFile && !audioFile)
              ? 'linear-gradient(135deg, #d97706, #dc2626)'
              : 'linear-gradient(135deg, #ea580c, #f97316)',
            color: 'white',
            border: 'none',
            padding: '16px 40px',
            borderRadius: '50px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: loading || (!imageFile && !audioFile) ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: loading || (!imageFile && !audioFile)
              ? 'none'
              : '0 8px 25px rgba(220, 38, 38, 0.3)',
            transform: loading || (!imageFile && !audioFile) ? 'scale(1)' : 'scale(1)',
            position: 'relative',
            overflow: 'hidden',
            minWidth: '200px'
          }}
          onMouseEnter={(e) => {
            if (!loading && (imageFile || audioFile)) {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 12px 35px rgba(220, 38, 38, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            if (!loading && (imageFile || audioFile)) {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 8px 25px rgba(220, 38, 38, 0.3)';
            }
          }}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{
                display: 'inline-block',
                width: '18px',
                height: '18px',
                border: '2px solid rgba(255,255,255,0.3)',
                borderTop: '2px solid white',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></span>
              Analyzing...
            </span>
          ) : (
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🔮</span>
              Predict Emotion
            </span>
          )}
        </button>

        {loading && (
          <div style={{
            marginTop: '2rem',
            padding: '2rem',
            background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
            borderRadius: '16px',
            border: '1px solid #bae6fd',
            textAlign: 'center',
            animation: 'pulse 2s infinite'
          }}>
            <div style={{
              fontSize: '2rem',
              marginBottom: '0.5rem',
              animation: 'bounce 1s infinite'
            }}>�</div>
            <h3 style={{
              color: '#dc2626',
              margin: '0 0 0.1rem',
              fontSize: '1.3rem',
              fontWeight: '600'
            }}>Analyzing Your Cat's Emotions...</h3>
            <p style={{
              color: '#0284c7',
              margin: 0,
              fontSize: '0.95rem'
            }}>Our AI is processing the {imageFile ? 'image' : 'audio'} data...</p>
          </div>
        )}

        {result && (
          <div style={{
            marginTop: '2rem',
            padding: '0',
            background: 'transparent',
            borderRadius: '0',
            border: 'none'
          }}>
            <div style={{
              background: result && ((result.image && result.image.emotion === 'Happy') || (result.audio && result.audio.emotion === 'Happy'))
                ? 'linear-gradient(135deg, #f8fafc, #f1f5f1)'
                : result && ((result.image && result.image.emotion === 'Angry') || (result.audio && result.audio.emotion === 'Angry'))
                  ? 'linear-gradient(135deg, #f8fafc, #fee2e2)'
                  : result && ((result.image && result.image.emotion === 'Scared') || (result.audio && result.audio.emotion === 'Scared'))
                    ? 'linear-gradient(135deg, #f8fafc, #f1f5f1)'
                    : result && ((result.image && result.image.emotion === 'Sad') || (result.audio && result.audio.emotion === 'Sad'))
                      ? 'linear-gradient(135deg, #f8fafc, #f1f5f1)'
                      : 'linear-gradient(135deg, #f8fafc, #f1f5f1)',
              borderRadius: '16px',
              padding: '1rem',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              border: '1px solid #e5e7eb',
              position: 'relative',
              overflow: 'hidden',
              maxWidth: '550px',
              margin: '0 auto'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: result && ((result.image && result.image.emotion === 'Happy') || (result.audio && result.audio.emotion === 'Happy'))
                  ? 'linear-gradient(90deg, #ea580c, #f97316, #ea580c)'
                  : result && ((result.image && result.image.emotion === 'Angry') || (result.audio && result.audio.emotion === 'Angry'))
                    ? 'linear-gradient(90deg, #dc2626, #f97316, #dc2626)'
                    : result && ((result.image && result.image.emotion === 'Scared') || (result.audio && result.audio.emotion === 'Scared'))
                      ? 'linear-gradient(90deg, #fbbf24, #f59e0b, #fbbf24)'
                      : result && ((result.image && result.image.emotion === 'Sad') || (result.audio && result.audio.emotion === 'Sad'))
                        ? 'linear-gradient(90deg, #6b7280, #fbbf24, #6b7280)'
                        : 'linear-gradient(90deg, #ea580c, #f97316, #ea580c)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2s infinite'
              }}></div>

              <h3 style={{
                color: '#1e293b',
                margin: '0 0 1rem',
                fontSize: '1.8rem',
                fontWeight: '700',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px'
              }}>
                <span style={{ fontSize: '1.2rem' }}>🐱</span>
                Emotion Analysis Results
              </h3>

              <div style={{
                display: 'grid',
                gap: '1rem',
                gridTemplateColumns: result.image && result.audio ? '1fr 1fr' : '1fr'
              }}>
                {result.image && (
                  <div style={{
                    background: 'linear-gradient(135deg, #fef2f2, #fef3c7)',
                    borderRadius: '16px',
                    padding: '1rem',
                    border: '1px solid #9d998bff',
                    position: 'relative'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '-10px',
                      left: '20px',
                      background: '#788eb9ff',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '10px',
                      fontSize: '0.75rem',
                      fontWeight: '400'
                    }}>IMAGE</div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '0.5rem',
                      marginTop: '0.25rem',
                    }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #6b7280, #475569)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem',
                        fontSize: '1.5rem'
                      }}>📷</div>
                      <div>
                        <div style={{
                          color: '#dc2626',
                          fontSize: '1.4rem',
                          fontWeight: '600',
                          margin: '0 0 0.25rem'
                        }}>{result.image.emotion}</div>
                        <div style={{
                          color: '#78350f',
                          fontSize: '0.9rem',
                          margin: 0
                        }}>Detected Emotion</div>
                      </div>
                    </div>

                    <div style={{
                      background: 'rgba(220, 38, 38, 0.1)',
                      borderRadius: '12px',
                      padding: '1rem',
                      textAlign: 'center'
                    }}>
                      <div style={{
                        color: '#dc2626',
                        fontSize: '0.85rem',
                        margin: '0 0 0.1rem',
                        fontWeight: '600'
                      }}>CONFIDENCE LEVEL</div>
                      <div style={{
                        color: '#d97706',
                        fontSize: '2rem',
                        fontWeight: '800',
                        margin: '0'
                      }}>{Math.round(result.image.confidence * 100)}%</div>
                      <div style={{
                        width: '100%',
                        height: '5px',
                        background: '#e2e8f0',
                        borderRadius: '3px',
                        marginTop: '0.1rem',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${result.image.confidence * 100}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #ea580c, #dc2626)',
                          borderRadius: '4px',
                          transition: 'width 0.5s ease'
                        }}></div>
                      </div>
                    </div>
                  </div>
                )}

                {result.audio && (
                  <div style={{
                    background: 'linear-gradient(135deg, #fef2f2, #fef3c7)',
                    borderRadius: '16px',
                    padding: '1rem',
                    border: '1px solid #c4b5fd',
                    position: 'relative'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '-10px',
                      left: '20px',
                      background: '#6b7280',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: '600'
                    }}>AUDIO</div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '0.5rem',
                      marginTop: '0.25rem',
                    }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #6b7280, #475569)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem',
                        fontSize: '1.5rem'
                      }}>🎵</div>
                      <div>
                        <div style={{
                          color: '#dc2626',
                          fontSize: '1.4rem',
                          fontWeight: '700',
                          margin: '0 0 0.25rem'
                        }}>{result.audio.emotion}</div>
                        <div style={{
                          color: '#5b21b6',
                          fontSize: '0.9rem',
                          margin: 0
                        }}>Detected Emotion</div>
                      </div>
                    </div>

                    <div style={{
                      background: 'rgba(220, 38, 38, 0.1)',
                      borderRadius: '12px',
                      padding: '1rem',
                      textAlign: 'center'
                    }}>
                      <div style={{
                        color: '#dc2626',
                        fontSize: '0.85rem',
                        margin: '0 0 0.1rem',
                        fontWeight: '600'
                      }}>CONFIDENCE LEVEL</div>
                      <div style={{
                        color: '#6d28d9',
                        fontSize: '2rem',
                        fontWeight: '800',
                        margin: '0'
                      }}>{Math.round(result.audio.confidence * 100)}%</div>
                      <div style={{
                        width: '100%',
                        height: '8px',
                        background: '#e2e8f0',
                        borderRadius: '4px',
                        marginTop: '0.25rem',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${result.audio.confidence * 100}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #ea580c, #dc2626)',
                          borderRadius: '4px',
                          transition: 'width 0.5s ease'
                        }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </section>

      {/* ================= WHY MEOW MOOD ================= */}
      <section className="meow-mood-section">
        <h2 className="meow-mood-title">Why Meow Mood?</h2>

        <div className="meow-mood-content">
          {/* LEFT CARDS */}
          <div className="meow-mood-text">
            <div className="meow-cards">
              <div className="meow-card">
                <h3>Why Cat Emotion Recognition Exists</h3>
                <p>
                  Cats express their feelings through subtle sounds and facial cues.
                  Recognizing these emotions helps humans respond appropriately.
                </p>
              </div>
              <div className="meow-card">
                <h3>Importance of Understanding Emotions</h3>
                <p>
                  Understanding cat emotions reduces stress and enhances well-being
                  for both cats and their owners.
                </p>
              </div>
              <div className="meow-card">
                <h3>AI Improves Human-Cat Bonding</h3>
                <p>
                  AI-powered tools analyze behavior and sound patterns, making
                  interactions more meaningful and enjoyable.
                </p>
              </div>
              <div className="meow-card">
                <h3>Enhancing Cat Care</h3>
                <p>
                  With AI insights, owners can provide timely care and a happier
                  environment for their feline companions.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="meow-mood-image">
            <img src={meowMoodImg} alt="Meow Mood" />
          </div>
        </div>
      </section>

      {/* ================= FEEDBACK POPUP ================= */}
      {
        showPopup && getDominantEmotion() && (
          <FeedbackPopup
            emotion={getDominantEmotion()}
            onClose={() => setShowPopup(false)}
          />
        )
      }

      {/* ================= CSS ================= */}
      <style>{`
        .hero-section {
          text-align: center;
          padding: 80px 20px;
          background: var(--light-bg);
        }

        .slider {
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .slider img {
          width: 220px;
          height: 140px;
          object-fit: cover;
          border-radius: 12px;
        }

        .hero-buttons {
          margin-top: 30px;
          display: flex;
          justify-content: center;
          gap: 20px;
        }

        .btn-primary {
          background: var(--primary-color);
          color: white;
          padding: 12px 30px;
          border-radius: 30px;
          text-decoration: none;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
          background: var(--accent-color);
          transform: translateY(-2px);
          color: white;
        }

        .btn-outline {
          border: 2px solid var(--primary-color);
          padding: 12px 30px;
          border-radius: 30px;
          text-decoration: none;
          color: var(--primary-color);
          font-weight: 600;
          background: white;
          transition: all 0.3s ease;
        }
        
        .btn-outline:hover {
          background: var(--secondary-color);
          color: var(--accent-color);
        }

        .emotion-section {
          background: var(--light-bg);
          padding: 80px 20px;
          text-align: center;
        }

        .emotion-container {
          max-width: 1000px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
        }

        .emotion-card {
          background: white;
          padding: 30px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
        }
        
        .emotion-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.12);
        }

        .upload-area {
          border: 2px dashed var(--primary-color);
          padding: 20px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.8);
          transition: all 0.3s ease;
        }
        
        .upload-area:hover {
          background: var(--secondary-color);
        }

        .image-preview {
          width: 100%;
          max-height: 220px;
          object-fit: cover;
          border-radius: 12px;
          margin: 12px 0;
        }

        .audio-canvas {
          margin-top: 12px;
          width: 100%;
          border-radius: 8px;
          background: #f3f4f6;
        }

        .predict-btn {
          margin-top: 40px;
          padding: 14px 52px;
          border-radius: 999px;
          border: none;
          font-weight: 600;
          color: white;
          cursor: pointer;
          background: linear-gradient(90deg, #7c3aed, #f59e0b);
        }

       .meow-mood-section {
  padding: 80px 20px;
  background: #f8f8ff;
  text-align: center;
}

.meow-mood-title {
  font-size: 40px;
  margin-bottom: 50px;
  text-align: center;
}

.meow-mood-content {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: center;
  max-width: 1200px;
  margin: auto;
  gap: 40px;
}

.meow-mood-text {
  flex: 1;
  min-width: 300px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.meow-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* 2x2 grid */
  gap: 10px;
}

.meow-card {
  background: #ffffff;
  padding: 20px 25px;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 180px; /* bigger card height */
}

.meow-card h3 {
  margin-bottom: 10px;
  font-size: 18px;
}

.meow-card p {
  font-size: 15px;
  line-height: 1.5;
}

.meow-mood-image {
  flex: 1;
  min-width: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.meow-mood-image img {
  width: 100%;
  max-width: 450px; /* slightly smaller image */
  border-radius: 20px;
  height: 450px;
  object-fit: cover;
  margin: 0 auto;
  display: block;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.meow-mood-image img:hover {
  transform: scale(1.02);
}

@media (max-width: 900px) {
  .meow-mood-content {
    flex-direction: column-reverse;
  }

  .meow-cards {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .meow-mood-image img {
    max-width: 50%;
  }
}
  .emotion-card, .result-box {
          background: white;
          padding: 25px;
          border-radius: 16px;
          margin-top: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        .image-preview { width:100%; margin-top:10px; border-radius:12px; }
        .predict-btn {
          margin-top: 30px;
          padding: 14px 50px;
          border-radius: 999px;
          background: linear-gradient(90deg,#7c3aed,#f59e0b);
          color:white;
          border:none;
          cursor:pointer;
        }
  .image-preview { width:100%; margin-top:10px; border-radius:12px; }
        .predict-btn {
          margin-top: 30px;
          padding: 14px 50px;
          border-radius: 999px;
          background: linear-gradient(90deg,#7c3aed,#f59e0b);
          color:white;
          border:none;
          cursor:pointer;
        }
        .result-item {
          margin-top: 15px;
          padding: 15px;
          background: #f3f4f6;
          border-radius: 12px;
        }
        .result-item strong {
          font-size: 20px;
          color:#7c3aed;
        }

    `}</style>
    </div >
  );
};

export default Home;

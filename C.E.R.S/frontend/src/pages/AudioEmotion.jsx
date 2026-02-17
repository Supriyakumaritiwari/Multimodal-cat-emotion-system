import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../index.css';

const AudioEmotion = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [audioUrl, setAudioUrl] = useState('');
  const [result, setResult] = useState(null);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [audioLevel, setAudioLevel] = useState(0);
  
  const audioRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationFrameId = useRef(null);

  // Clean up audio context on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setAudioUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      
      // Set up audio context for visualization
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      
      // Create analyser for visualization
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      source.connect(analyserRef.current);
      
      // Start visualization
      visualize();
      
      const audioChunks = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.push(event.data);
        }
      };
      
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedBlob(audioBlob);
        setAudioUrl(audioUrl);
        setSelectedFile(new File([audioBlob], 'recording.wav', { type: 'audio/wav' }));
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not access microphone. Please check your permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      }
    }
  };

  const visualize = () => {
    if (!analyserRef.current) return;
    
    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    const draw = () => {
      animationFrameId.current = requestAnimationFrame(draw);
      
      analyserRef.current.getByteFrequencyData(dataArray);
      
      // Calculate average volume
      let sum = 0;
      for (let i = 0; i < bufferLength; i++) {
        sum += dataArray[i];
      }
      const average = sum / bufferLength;
      
      // Scale to 0-100 for visualization
      const level = Math.min(100, Math.max(0, (average / 255) * 150));
      setAudioLevel(level);
    };
    
    draw();
  };

  const handleAnalyze = () => {
    if (!selectedFile) {
      alert('Please record or upload an audio file first');
      return;
    }

    // Simulate API call
    setIsAnalyzing(true);
    
    // This is a mock implementation - in a real app, you would call your API here
    setTimeout(() => {
      // Mock response
      const mockResult = {
        emotion: 'Content',
        confidence: 78.3,
        features: {
          pitch: 'Medium to high',
          duration: 'Medium',
          purrDetected: true,
          meowType: 'Short, soft meow'
        },
        description: 'The audio suggests your cat is content and possibly seeking attention. The presence of purring indicates comfort and happiness.'
      };
      
      setResult(mockResult);
      setIsAnalyzing(false);
    }, 2500);
  };

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  return (
    <div className="audio-emotion-page" style={{
      padding: '2rem 0 4rem',
      minHeight: 'calc(100vh - 200px)',
    }}>
      <div className="container">
        <div style={{
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <Link 
            to="/" 
            style={{
              color: 'var(--primary-color)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            ← Back to Home
          </Link>
          <h1 style={{
            color: 'var(--accent-color)',
            margin: 0,
            flex: 1,
            textAlign: 'center',
          }}>
            Audio Emotion Detection
          </h1>
          <div style={{ width: '100px' }}></div> {/* For spacing */}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2rem',
          '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr',
          },
        }}>
          {/* Input Section */}
          <div className="input-section" style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          }}>
            <h2 style={{
              color: 'var(--primary-color)',
              marginTop: 0,
              marginBottom: '1.5rem',
              fontSize: '1.5rem',
            }}>Record or Upload Audio</h2>
            
            <div style={{
              border: '2px dashed #ddd',
              borderRadius: '8px',
              padding: '2rem',
              textAlign: 'center',
              marginBottom: '1.5rem',
              backgroundColor: audioUrl ? 'transparent' : 'var(--light-bg)',
              position: 'relative',
              minHeight: '200px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {audioUrl ? (
                <div style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1rem',
                }}>
                  <div style={{
                    width: '100%',
                    height: '100px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: `${audioLevel}%`,
                      backgroundColor: 'var(--primary-color)',
                      opacity: 0.7,
                      transition: 'height 0.1s ease-out',
                    }}></div>
                    <button 
                      onClick={playAudio}
                      style={{
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        border: 'none',
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        zIndex: 1,
                      }}
                    >
                      ▶
                    </button>
                    <audio 
                      ref={audioRef} 
                      src={audioUrl} 
                      onPlay={() => {
                        // Start visualization when audio plays
                        if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
                          audioContextRef.current.resume();
                        }
                      }}
                      onEnded={() => {
                        // Reset visualization when audio ends
                        setAudioLevel(0);
                      }}
                    />
                  </div>
                  <p style={{
                    margin: 0,
                    color: 'var(--text-dark)',
                    fontSize: '0.9rem',
                  }}>
                    {selectedFile?.name || 'Recording'}
                  </p>
                </div>
              ) : (
                <>
                  <div style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    color: 'var(--primary-color)',
                  }}>
                    🎤
                  </div>
                  <p style={{
                    marginBottom: '1rem',
                    color: 'var(--text-dark)',
                  }}>
                    Record your cat's sounds or upload an audio file
                  </p>
                </>
              )}
              
              <input
                type="file"
                id="audio-upload"
                accept="audio/*"
                onChange={handleFileChange}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'pointer',
                }}
              />
            </div>
            
            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  style={{
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '12px',
                    height: '12px',
                    backgroundColor: 'white',
                    borderRadius: '50%',
                  }}></span>
                  Record
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  style={{
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '12px',
                    height: '12px',
                    backgroundColor: 'white',
                    borderRadius: '2px',
                  }}></span>
                  Stop Recording
                </button>
              )}
              
              <button
                onClick={() => document.getElementById('audio-upload').click()}
                style={{
                  backgroundColor: 'var(--secondary-color)',
                  color: 'var(--text-dark)',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                }}
              >
                {audioUrl ? 'Change File' : 'Upload Audio'}
              </button>
              
              <button
                onClick={handleAnalyze}
                disabled={!selectedFile || isAnalyzing}
                style={{
                  backgroundColor: selectedFile && !isAnalyzing ? 'var(--primary-color)' : '#ccc',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '4px',
                  cursor: selectedFile && !isAnalyzing ? 'pointer' : 'not-allowed',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                }}
              >
                {isAnalyzing ? 'Analyzing...' : 'Analyze Emotion'}
              </button>
            </div>
            
            <p style={{
              fontSize: '0.85rem',
              color: '#666',
              textAlign: 'center',
              marginTop: '1rem',
            }}>
              Supported formats: WAV, MP3 (Max 10MB)
            </p>
            
            {isRecording && (
              <div style={{
                marginTop: '1.5rem',
                textAlign: 'center',
              }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  backgroundColor: 'rgba(220, 53, 69, 0.1)',
                  borderRadius: '20px',
                }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#dc3545',
                    borderRadius: '50%',
                    animation: 'pulse 1.5s infinite',
                  }}></div>
                  <span style={{
                    color: '#dc3545',
                    fontWeight: '500',
                    fontSize: '0.9rem',
                  }}>Recording...</span>
                </div>
              </div>
            )}
          </div>
          
          {/* Results Section */}
          <div className="results-section" style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          }}>
            <h2 style={{
              color: 'var(--primary-color)',
              marginTop: 0,
              marginBottom: '1.5rem',
              fontSize: '1.5rem',
            }}>Analysis Results</h2>
            
            {isAnalyzing ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '300px',
              }}>
                <div className="spinner" style={{
                  width: '50px',
                  height: '50px',
                  border: '5px solid var(--secondary-color)',
                  borderTop: '5px solid var(--primary-color)',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginBottom: '1rem',
                }}></div>
                <p style={{
                  color: 'var(--text-dark)',
                  fontSize: '1.1rem',
                }}>Analyzing your cat's vocalizations...</p>
              </div>
            ) : result ? (
              <div className="results-container" style={{
                backgroundColor: 'var(--light-bg)',
                padding: '1.5rem',
                borderRadius: '8px',
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid #ddd',
                }}>
                  <div style={{
                    backgroundColor: 'var(--secondary-color)',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem',
                    flexShrink: 0,
                  }}>
                    <span style={{
                      fontSize: '2rem',
                    }}>
                      {result.emotion === 'Content' ? '😊' : 
                       result.emotion === 'Distressed' ? '😿' :
                       result.emotion === 'Playful' ? '😸' :
                       result.emotion === 'Hungry' ? '😾' : '🐱'}
                    </span>
                  </div>
                  <div>
                    <h3 style={{
                      color: 'var(--accent-color)',
                      margin: '0 0 0.25rem',
                      fontSize: '1.5rem',
                    }}>{result.emotion}</h3>
                    <p style={{
                      color: 'var(--text-dark)',
                      margin: 0,
                      fontSize: '0.9rem',
                    }}>
                      Confidence: <strong>{result.confidence}%</strong>
                    </p>
                  </div>
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{
                    color: 'var(--primary-color)',
                    margin: '0 0 0.75rem',
                    fontSize: '1.1rem',
                  }}>Audio Analysis</h4>
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                  }}>
                    {Object.entries(result.features).map(([key, value]) => (
                      <li key={key} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '0.5rem 0',
                        borderBottom: '1px solid #eee',
                      }}>
                        <span style={{ 
                          color: 'var(--text-dark)',
                          textTransform: 'capitalize',
                        }}>{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                        <span style={{ 
                          color: 'var(--accent-color)',
                          fontWeight: '500',
                          textAlign: 'right',
                          maxWidth: '60%',
                        }}>{value.toString()}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 style={{
                    color: 'var(--primary-color)',
                    margin: '0 0 0.5rem',
                    fontSize: '1.1rem',
                  }}>Interpretation</h4>
                  <p style={{
                    color: 'var(--text-dark)',
                    margin: 0,
                    lineHeight: 1.6,
                  }}>
                    {result.description}
                  </p>
                </div>
              </div>
            ) : (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '300px',
                textAlign: 'center',
                color: '#666',
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem',
                  opacity: 0.5,
                }}>
                  🎵
                </div>
                <p style={{
                  margin: '0 0 1rem',
                  fontSize: '1.1rem',
                }}>
                  Record or upload cat sounds and click "Analyze Emotion" to see the results.
                </p>
                <p style={{
                  margin: 0,
                  fontSize: '0.9rem',
                  opacity: 0.8,
                }}>
                  The system will analyze vocal patterns to determine the emotional state of the cat.
                </p>
              </div>
            )}
            
            <div style={{
              marginTop: '2rem',
              padding: '1.5rem',
              backgroundColor: 'var(--secondary-color)',
              borderRadius: '8px',
            }}>
              <h4 style={{
                color: 'var(--accent-color)',
                marginTop: 0,
                marginBottom: '0.75rem',
                fontSize: '1.1rem',
              }}>Tips for Best Results</h4>
              <ul style={{
                margin: 0,
                paddingLeft: '1.25rem',
                color: 'var(--text-dark)',
              }}>
                <li>Record in a quiet environment</li>
                <li>Get close to your cat (about 1-2 feet away)</li>
                <li>Record for at least 5-10 seconds</li>
                <li>Try to capture natural vocalizations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{
        `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        `
      }</style>
    </div>
  );
};

export default AudioEmotion;

import React, { useEffect, useState } from 'react';
import { catEmotionData } from '../data/catEmotions';

const FeedbackPopup = ({ emotion, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const data = catEmotionData[emotion] || catEmotionData.Neutral;

    useEffect(() => {
        // Trigger animation after mount
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(onClose, 300); // Wait for animation to finish
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '350px',
            maxWidth: '90vw',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            zIndex: 1000,
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(100px) scale(0.9)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            overflow: 'hidden',
            fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
        }}>
            {/* Header */}
            <div style={{
                background: emotion === 'Happy' ? 'linear-gradient(135deg, #f97316, #ea580c)' :
                    emotion === 'Angry' ? 'linear-gradient(135deg, #dc2626, #b91c1c)' :
                        emotion === 'Scared' ? 'linear-gradient(135deg, #f59e0b, #d97706)' :
                            emotion === 'Sad' ? 'linear-gradient(135deg, #64748b, #475569)' :
                                'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: 'white'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.5rem' }}>
                        {emotion === 'Happy' ? '😺' :
                            emotion === 'Angry' ? '😾' :
                                emotion === 'Scared' ? '🙀' :
                                    emotion === 'Sad' ? '😿' : '🐱'}
                    </span>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700' }}>
                        Result: {emotion}
                    </h3>
                </div>
                <button
                    onClick={handleClose}
                    style={{
                        background: 'rgba(255,255,255,0.2)',
                        border: 'none',
                        color: 'white',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1rem',
                        transition: 'background 0.2s'
                    }}
                    onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.4)'}
                    onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
                >
                    ✕
                </button>
            </div>

            {/* Content */}
            <div style={{ padding: '20px' }}>
                <p style={{
                    marginTop: 0,
                    marginBottom: '16px',
                    color: '#334155',
                    fontSize: '0.95rem',
                    fontWeight: '500',
                    lineHeight: '1.5'
                }}>
                    {data.message}
                </p>

                <div style={{ marginBottom: '12px' }}>
                    <h4 style={{
                        color: '#166534',
                        margin: '0 0 8px 0',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}>
                        ✅ DO's
                    </h4>
                    <ul style={{
                        margin: 0,
                        paddingLeft: '20px',
                        fontSize: '0.85rem',
                        color: '#475569',
                        lineHeight: '1.4'
                    }}>
                        {data.dos.slice(0, 3).map((item, idx) => (
                            <li key={idx} style={{ marginBottom: '4px' }}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 style={{
                        color: '#991b1b',
                        margin: '0 0 8px 0',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}>
                        ❌ DON'Ts
                    </h4>
                    <ul style={{
                        margin: 0,
                        paddingLeft: '20px',
                        fontSize: '0.85rem',
                        color: '#475569',
                        lineHeight: '1.4'
                    }}>
                        {data.donts.slice(0, 2).map((item, idx) => (
                            <li key={idx} style={{ marginBottom: '4px' }}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default FeedbackPopup;

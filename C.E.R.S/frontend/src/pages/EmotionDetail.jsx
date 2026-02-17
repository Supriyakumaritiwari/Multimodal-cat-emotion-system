import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { moodData } from '../data/moodData';
import { motion } from 'framer-motion';

const EmotionDetail = () => {
    const { id } = useParams();
    const data = moodData[id];

    if (!data) return (
        <div style={{ padding: '8rem 2rem', textAlign: 'center' }}>
            <h2>Emotion Not Found</h2>
            <Link to="/emotion-categories" className="btn">Return to Library</Link>
        </div>
    );

    return (
        <div style={{ background: 'var(--background-color)', minHeight: '100vh', overflowX: 'hidden' }}>

            {/* Full Screen Hero with Glass Overlay */}
            <div style={{
                position: 'relative',
                height: '85vh',
                width: '100vw',
                overflow: 'hidden'
            }}>
                <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src={data.heroImage}
                    alt={data.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />

                {/* Gradient Overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, var(--background-color) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.7) 100%)'
                }} />

                {/* Hero Content */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '0 2rem 6rem'
                }}>
                    <div className="container">
                        <Link to="/emotion-categories" style={{
                            color: 'white',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginBottom: '2rem',
                            opacity: 0.9,
                            fontWeight: 500
                        }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                            Back to Library
                        </Link>

                        <motion.h1
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            style={{
                                color: 'white',
                                fontSize: 'min(5rem, 15vw)',
                                margin: 0,
                                lineHeight: 1
                            }}
                        >
                            {data.name}
                        </motion.h1>

                        <motion.p
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            style={{
                                color: 'rgba(255,255,255,0.9)',
                                fontSize: '1.5rem',
                                maxWidth: '700px',
                                marginTop: '1rem',
                                fontWeight: 300
                            }}
                        >
                            {data.description}
                        </motion.p>
                    </div>
                </div>
            </div>

            <div className="container" style={{ position: 'relative', marginTop: '-4rem', paddingBottom: '8rem' }}>

                {/* Insight Section: Split Layout */}
                <section style={{ marginBottom: '8rem' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '4rem',
                        alignItems: 'center'
                    }}>
                        {/* Text Content */}
                        <div>
                            <span style={{
                                color: 'var(--primary-color)',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                fontSize: '0.875rem'
                            }}>Inside Mental State</span>
                            <h2 style={{ fontSize: '3rem', margin: '1rem 0 2rem' }}>Understanding {data.name}</h2>
                            <p style={{ fontSize: '1.125rem', marginBottom: '2rem' }}>
                                To truly connect with your cat, you must understand the world through their eyes.
                                When a cat is {data.name.toLowerCase()}, their sensory experience changes completely.
                            </p>

                            <div className="glass-panel" style={{
                                padding: '2rem',
                                borderRadius: '16px',
                                background: 'rgba(255,255,255,0.5)'
                            }}>
                                <h4 style={{ margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span>💭</span> Internal Thought Process
                                </h4>
                                <p style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '1.1rem', margin: 0 }}>
                                    "{data.thoughtProcess}"
                                </p>
                            </div>
                        </div>

                        {/* Visual / Icon / Stat Area (Abstract representation) */}
                        <div style={{
                            background: 'var(--surface-color)',
                            padding: '3rem',
                            borderRadius: '32px',
                            boxShadow: 'var(--shadow-xl)'
                        }}>
                            <h3 style={{ marginBottom: '2rem' }}>Key Indicators</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {data.handlingGuide.slice(0, 3).map((item, i) => (
                                    <li key={i} style={{
                                        padding: '1rem 0',
                                        borderBottom: '1px solid rgba(0,0,0,0.05)',
                                        display: 'flex',
                                        gap: '1rem',
                                        alignItems: 'start'
                                    }}>
                                        <div style={{
                                            background: 'var(--secondary-color)',
                                            color: 'var(--primary-color)',
                                            width: '24px',
                                            height: '24px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '0.75rem',
                                            fontWeight: 'bold',
                                            marginTop: '4px'
                                        }}>{i + 1}</div>
                                        <span style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Horizontal Scroll Vlogs */}
                <section style={{ marginBottom: '8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '2rem' }}>
                        <div>
                            <span style={{ color: 'var(--primary-color)', fontWeight: 700, letterSpacing: '1px' }}>LEARN</span>
                            <h2>Expert Vlogs</h2>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn-secondary" style={{ width: '48px', height: '48px', borderRadius: '50%', padding: 0 }}>←</button>
                            <button className="btn-secondary" style={{ width: '48px', height: '48px', borderRadius: '50%', padding: 0 }}>→</button>
                        </div>
                    </div>

                    <div style={{
                        display: 'flex',
                        gap: '2rem',
                        overflowX: 'auto',
                        paddingBottom: '2rem',
                        scrollSnapType: 'x mandatory'
                    }}>
                        {data.videos && data.videos.map((video, idx) => (
                            <div key={idx} style={{
                                minWidth: '400px',
                                scrollSnapAlign: 'start',
                                background: 'var(--surface-color)',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-md)'
                            }}>
                                <div style={{ position: 'relative', paddingTop: '56.25%', background: 'black' }}>
                                    <iframe
                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                                        src={`https://www.youtube.com/embed/${video.id}`}
                                        title={video.title}
                                        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                                <div style={{ padding: '1.5rem' }}>
                                    <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>{video.title}</h4>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                        <span>Video Guide</span>
                                        <span>•</span>
                                        <span>Pet Expert Series</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Visual Mood Board (Masonry-ish) */}
                <section style={{ marginBottom: '8rem' }}>
                    <h2>Visual Mood Board</h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                        gap: '1.5rem',
                        marginTop: '2rem'
                    }}>
                        {data.galleryImages && data.galleryImages.map((img, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.02 }}
                                style={{
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    boxShadow: 'var(--shadow-md)',
                                    aspectRatio: idx % 2 === 0 ? '4/3' : '3/4' /* Varied aspect ratios */
                                }}
                            >
                                <img src={img} alt="Mood" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Care & Health - Card Grid */}
                <section>
                    <h2 style={{ marginBottom: '2rem' }}>Comprehensive Care</h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        <div className="card" style={{ padding: '2.5rem' }}>
                            <h3 style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span>💚</span> Care Guide
                            </h3>
                            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                                {data.careGuide.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                            </ul>
                        </div>

                        <div className="card" style={{ padding: '2.5rem' }}>
                            <h3 style={{ color: '#ec4899', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span>🍖</span> Diet & Nutrition
                            </h3>
                            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                                {data.dietary.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                            </ul>
                        </div>

                        <div className="card" style={{ padding: '2.5rem' }}>
                            <h3 style={{ color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span>⚕️</span> Medical
                            </h3>
                            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                                {data.medical.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                            </ul>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default EmotionDetail;

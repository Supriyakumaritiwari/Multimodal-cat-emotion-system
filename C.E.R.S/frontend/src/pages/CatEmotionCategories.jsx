import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { moodData } from '../data/moodData';

const CatEmotionCategories = () => {
  const emotions = Object.values(moodData);

  return (
    <div style={{ background: 'var(--background-color)', minHeight: '100vh', paddingBottom: '6rem' }}>

      {/* Premium Hero Section */}
      <section style={{
        padding: '8rem 2rem 5rem',
        textAlign: 'center',
        background: 'linear-gradient(to bottom, var(--secondary-color), transparent)'
      }}>
        <div className="container">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: 'var(--accent-color)',
              marginBottom: '1rem',
              display: 'block'
            }}
          >
            Feline Intelligence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gradient"
            style={{
              fontSize: 'min(4rem, 12vw)',
              marginBottom: '1.5rem',
              letterSpacing: '-0.03em',
              lineHeight: 1.1
            }}
          >
            Mood Library
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              fontSize: '1.25rem',
              maxWidth: '600px',
              margin: '0 auto',
              color: 'var(--text-secondary)'
            }}
          >
            Understand Your Pet’s Emotions. Decoding the secret language of cats with professional behavioral insights.
          </motion.p>
        </div>
      </section>

      {/* Netflix-style Card Grid */}
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem'
        }}>
          {emotions.map((emotion, index) => (
            <Link
              to={`/emotion/${emotion.id}`}
              key={emotion.id}
              style={{ textDecoration: 'none' }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="card"
                style={{
                  height: '480px', /* Tall premium cards */
                  display: 'flex',
                  flexDirection: 'column',
                  border: 'none',
                  boxShadow: 'var(--shadow-lg)'
                }}
              >
                {/* Image Section - Takes majority of space */}
                <div style={{
                  flex: '2', /* 2/3 of card */
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
                    zIndex: 2
                  }} />
                  <img
                    src={emotion.heroImage}
                    alt={emotion.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease-out'
                    }}
                  />
                  {/* Floating badge */}
                  <div style={{
                    position: 'absolute',
                    top: '1.5rem',
                    right: '1.5rem',
                    background: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(4px)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '99px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    zIndex: 3
                  }}>
                    Learn More
                  </div>
                </div>

                {/* Content Section */}
                <div style={{
                  flex: '1',
                  padding: '2rem',
                  background: 'var(--surface-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}>
                  <h3 style={{
                    fontSize: '1.75rem',
                    marginBottom: '0.5rem',
                    color: 'var(--text-primary)'
                  }}>
                    {emotion.name}
                  </h3>
                  <p style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '1.5rem',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {emotion.description}
                  </p>

                  <div style={{
                    color: 'var(--primary-color)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '1rem'
                  }}>
                    Explore Emotion
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CatEmotionCategories;

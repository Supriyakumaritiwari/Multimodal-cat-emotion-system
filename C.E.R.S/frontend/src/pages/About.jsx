import catImg from "../assets/cat-about-header.jpg";

const About = () => {
  return (
    <div className="about-wrapper">
      {/* HERO */}
      <section className="hero">
        <h1>Understanding Every Meow and Blink</h1>

        <div className="hero-image">
          <img src={catImg} alt="Cat Emotion AI" />
        </div>
      </section>

      {/* MISSION + HOW IT WORKS */}
      <section className="two-col">
        <div className="card hover-card">
          <h3>🐾 Our Mission</h3>
          <p>
            Cats are masters of subtlety. MeowMood uses Artificial Intelligence
            and Computer Vision to decode feline facial expressions and vocal
            cues, helping humans understand their emotions better.
          </p>
        </div>

        <div className="card hover-card">
          <h3>⚙️ How It Works</h3>
          <ul>
            <li>Real-time facial emotion analysis</li>
            <li>Audio-based vocal emotion recognition</li>
            <li>Non-invasive and pet-friendly approach</li>
          </ul>
        </div>
      </section>
      {/* EMOTION CATEGORIES */}
      <section className="emotion-categories">
        <h2>🐱 Feline Emotion Categories</h2>

        <div className="emotion-grid">
          <div className="emotion-card">
            <span>😺</span>
            <p>Content</p>
          </div>

          <div className="emotion-card">
            <span>😾</span>
            <p>Stressed</p>
          </div>

          <div className="emotion-card">
            <span>😸</span>
            <p>Relaxed</p>
          </div>

          <div className="emotion-card">
            <span>🙀</span>
            <p>Scared</p>
          </div>

          <div className="emotion-card">
            <span>😿</span>
            <p>Sad</p>
          </div>

          <div className="emotion-card">
            <span>😠</span>
            <p>Anxious</p>
          </div>
        </div>
      </section>




      {/* WHY */}
      <section className="why card hover-card">
        <h2>Why We Built This</h2>
        <p>
          The smallest feline expressions carry meaningful emotions. MeowMood
          bridges the communication gap between cats and humans using AI-driven
          insights to improve animal welfare, research, and emotional bonding.
        </p>
      </section>

      {/* CSS */}
      <style>{`
        :root {
          --primary: #e85b5b;
          --bg: #f7f7f7;
          --dark: #a07d7dff;
        }

        .about-wrapper {
          background: var(--bg);
          padding: 4rem 1rem;
          font-family: 'Inter', sans-serif;
        }

        /* HERO */
        .hero {
          text-align: center;
          margin-bottom: 4rem;
        }

        .hero h1 {
          font-size: 2.6rem;
          font-weight: 700;
          margin-bottom: 2rem;
          color: var(--dark);
        }

        .hero-image {
          max-width: 620px;
          margin: auto;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
          transition: transform 0.4s ease;
        }

        .hero-image:hover {
          transform: scale(1.02);
        }

        .hero-image img {
          width: 100%;
          display: block;
        }

        /* TWO COLUMN */
        .two-col {
          max-width: 1100px;
          margin: 0 auto 4rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        /* CARD */
        .card {
          background: white;
          padding: 2rem;
          border-radius: 14px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.08);
        }

        .hover-card {
          transition: all 0.35s ease;
        }

        .hover-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 45px rgba(0,0,0,0.15);
        }

        .card h3 {
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .card ul {
          padding-left: 1.2rem;
        }

        .card li {
          margin-bottom: 0.6rem;
        }
          .emotion-categories {
  max-width: 900px;
  margin: 0 auto 4rem;
  text-align: center;
}

.emotion-categories h2 {
  font-size: 2rem;
  margin-bottom: 2rem;
}

.emotion-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1.5rem;
}

.emotion-card {
  background: #fff;
  border-radius: 16px;
  padding: 1.5rem 1rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.emotion-card span {
  font-size: 2.2rem;
  display: block;
  margin-bottom: 0.5rem;
}

.emotion-card p {
  font-weight: 600;
}

.emotion-card:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 18px 40px rgba(0,0,0,0.18);
}




        /* WHY */
        .why {
          max-width: 900px;
          margin: auto;
          text-align: center;
        }

        .why h2 {
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .why p {
          font-size: 1.05rem;
          color: #444;
          line-height: 1.7;
        }
      `}</style>
    </div>
  );
};

export default About;

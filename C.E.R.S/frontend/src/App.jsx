import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import About from './pages/About';
import Bibliography from './pages/Bibliography';
import Contact from './pages/Contact';
import ImageEmotion from './pages/ImageEmotion';
import AudioEmotion from './pages/AudioEmotion';
import CatEmotionCategories from './pages/CatEmotionCategories';
import EmotionDetail from './pages/EmotionDetail';
import Footer from './pages/footer';

import './index.css';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme =
      localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <Router>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/bibliography" element={<Bibliography />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/image-emotion" element={<ImageEmotion />} />
        <Route path="/audio-emotion" element={<AudioEmotion />} />
        <Route path="/emotion-categories" element={<CatEmotionCategories />} />
        <Route path="/emotion/:id" element={<EmotionDetail />} />

        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

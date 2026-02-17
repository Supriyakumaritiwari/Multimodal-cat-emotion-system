import React from 'react';
import { FaInstagram, FaGithub, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="meow-footer">
      <div className="meow-footer-content">
        <p className="meow-footer-quote">
          "Understanding a cat's emotions is the key to a happier, healthier bond."
        </p>

        <a href="#contact" className="meow-footer-link">
          GetInTouch();
        </a>

        <div className="meow-footer-icons">
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="GitHub"><FaGithub /></a>
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
          <a href="mailto:91ethics@email.com" aria-label="Email"><FaEnvelope /></a>
        </div>

        <p className="meow-footer-copy">
          2026 MeowMood. All Rights Reserved.
        </p>
      </div>

      <style jsx>{`
        .meow-footer {
          background: radial-gradient(circle at top, #3a3a3a, #1f1f1f);
          padding: 50px 20px 25px;
          text-align: center;
          color: #e0e0e0;
        }

        .meow-footer-content {
          max-width: 900px;
          margin: auto;
        }

        .meow-footer-quote {
          font-size: 22px;
          font-weight: 300;
          letter-spacing: 0.5px;
          margin-bottom: 20px;
          color: #f2f2f2;
        }

        .meow-footer-link {
          display: inline-block;
          margin-bottom: 20px;
          font-size: 18px;
          color: #bdbdbd;
          text-decoration: none;
          font-family: monospace;
          transition: color 0.3s ease;
        }

        .meow-footer-link:hover {
          color: #ffffff;
        }

        .meow-footer-icons {
          display: flex;
          justify-content: center;
          gap: 18px;
          margin-bottom: 25px;
        }

        .meow-footer-icons a {
          width: 50px;
          height: 50px;
          border: 1px solid #777;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e0e0e0;
          font-size: 18px;
          transition: all 0.3s ease;
        }

        .meow-footer-icons a:hover {
          background: #e0e0e0;
          color: #1f1f1f;
          transform: translateY(-3px);
        }

        .meow-footer-copy {
          font-size: 14px;
          color: #9e9e9e;
          margin-top: 5px;
        }

        @media (max-width: 768px) {
          .meow-footer-quote {
            font-size: 22px;
          }
          
          .meow-footer-icons a {
            width: 45px;
            height: 45px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
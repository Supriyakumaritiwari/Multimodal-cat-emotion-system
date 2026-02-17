import React, { useState } from "react";

const Contact = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
    // Hide popup after 3 seconds
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <>
      <section className="contact-section">
        <div className="contact-container">

          <h2 className="contact-heading">
            Let&apos;s <span className="connect">Connect</span>
          </h2>

          <div className="contact-content">

            <div className="contact-left">
              <h3>
                <span className="say">Say</span>{" "}
                <span className="hello">Hello!</span>
              </h3>

              <p>
                Open for new projects and collaborations. Let&apos;s build
                something amazing together.
              </p>

              <div className="contact-info">
                <p>✉️ 9iethics@gmail.com</p>
                <p>📞 +91 9876543210</p>
                <p>📍 Satna, Madhya Pradesh</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label>Your Name</label>
              <input type="text" placeholder="Enter your name" required />

              <label>Your Email</label>
              <input type="email" placeholder="Enter your email" required />

              <label>Drop Message</label>
              <textarea placeholder="Enter your message" required></textarea>

              <button type="submit" className="submit-btn">
                Submit
              </button>
            </form>

          </div>
        </div>
      </section>

      {/* SUCCESS POPUP */}
      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <div className="popup-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Message Sent!</h3>
            <p>Thanks for reaching out. I'll get back to you soon.</p>
            <button className="popup-close" onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}

      <style>{`
        .contact-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #f3f4f6, #e5e7eb, #f9fafb);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-container {
          max-width: 1200px;
          width: 100%;
          padding: 80px 40px;
        }

        .contact-heading {
          text-align: center;
          font-size: 48px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 80px;
        }

        .connect {
          color: #6b7280;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
        }

        .contact-left h3 {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 20px;
          color: #111827;
        }

        .say {
          color: #7c3aed;
        }

        .hello {
          color: #f59e0b;
        }

        .contact-left p {
          color: #374151;
          line-height: 1.7;
          margin-bottom: 30px;
          max-width: 420px;
        }

        /* FIXED COLOR HERE */
        .contact-info p {
          color: #1f2937;
          margin-bottom: 18px;
          font-size: 16px;
        }

        .contact-form label {
          display: block;
          color: #111827;
          font-size: 14px;
          margin-bottom: 6px;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 14px;
          background: #ffffff;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          color: #111827;
          margin-bottom: 22px;
          outline: none;
        }

        .contact-form input::placeholder,
        .contact-form textarea::placeholder {
          color: #9ca3af;
        }

        .contact-form textarea {
          height: 120px;
          resize: none;
        }

        .submit-btn {
          --gradient-start: #7c3aed;
          --gradient-end: #f59e0b;
          --gradient-hover: #6d28d9;
          --gradient-active: #d97706;
          padding: 12px 48px;
          border-radius: 999px;
          border: none;
          font-weight: 600;
          color: white;
          cursor: pointer;
          background: linear-gradient(90deg, var(--gradient-start), var(--gradient-end));
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          z-index: 1;
          box-shadow: 0 4px 15px rgba(124, 58, 237, 0.6);
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(24, 245, 149, 0.6);
        }

        .submit-btn:active {
          transform: translateY(0);
          box-shadow: 0 2px 10px rgba(77, 15, 184, 0.84);
        }

        .submit-btn::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, var(--gradient-hover), var(--gradient-active));
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }

        .submit-btn:hover::after {
          opacity: 1;
        }

        /* POPUP STYLES */
        .popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(4px);
          animation: fadeIn 0.3s ease;
        }

        .popup-content {
          background: white;
          padding: 40px;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          max-width: 400px;
          width: 90%;
          animation: scaleUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .popup-icon {
          width: 60px;
          height: 60px;
          background: #10b981;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          box-shadow: 0 10px 20px rgba(16, 185, 129, 0.3);
        }

        .popup-icon svg {
          width: 32px;
          height: 32px;
        }

        .popup-content h3 {
          font-size: 24px;
          color: #111827;
          margin-bottom: 10px;
          font-weight: 700;
        }

        .popup-content p {
          color: #6b7280;
          margin-bottom: 30px;
          line-height: 1.5;
        }

        .popup-close {
          background: #111827;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 99px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .popup-close:hover {
          background: #374151;
          transform: translateY(-2px);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleUp {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        @media (max-width: 900px) {
          .contact-content {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .contact-heading {
            font-size: 36px;
          }
        }
      `}</style>
    </>
  );
};

export default Contact;

import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <div className="about-header">
          <h1 className="about-title">About Explorer App</h1>
          <p className="about-subtitle">A React-based Todo & Posts Management Application</p>
        </div>

        <div className="about-card">
          <h2 className="section-title">📋 About This Project</h2>
          <p className="about-text">
            This is a React application built as part of an academic assignment to demonstrate 
            modern web development skills. The app allows users to manage todos and explore posts 
            fetched from JSONPlaceholder API.
          </p>
        </div>

        <div className="about-card">
          <h2 className="section-title">🎯 Features</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">📝</div>
              <div className="feature-text">Todo Management with CRUD operations</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📰</div>
              <div className="feature-text">Posts Explorer with search & filter</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🎨</div>
              <div className="feature-text">Responsive & Modern UI Design</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔍</div>
              <div className="feature-text">Advanced Search Functionality</div>
            </div>
          </div>
        </div>

        <div className="about-card">
          <h2 className="section-title">👨‍💻 Developer Information</h2>
          <div className="developer-info">
            <div className="info-item">
              <span className="info-label">Name:</span>
              <span className="info-value">Anower Hossain</span>
            </div>
            <div className="info-item">
              <span className="info-label">Class Roll:</span>
              <span className="info-value">02</span>
            </div>
            <div className="info-item">
              <span className="info-label">Course:</span>
              <span className="info-value">React Assignment</span>
            </div>
            <div className="info-item">
              <span className="info-label">Submitted To:</span>
              <span className="info-value">Muktar Mridha Sir</span>
            </div>
          </div>
        </div>

        <div className="about-card">
          <h2 className="section-title">🛠️ Technologies Used</h2>
          <div className="tech-stack">
            <div className="tech-item">React.js</div>
            <div className="tech-item">React Router</div>
            <div className="tech-item">CSS3</div>
            <div className="tech-item">JavaScript (ES6+)</div>
            <div className="tech-item">JSONPlaceholder API</div>
            <div className="tech-item">LocalStorage</div>
          </div>
        </div>

        <div className="about-card">
          <h2 className="section-title">📞 Contact</h2>
          <p className="about-text">
            For any queries or feedback regarding this application, please contact:
          </p>
          <div className="contact-info">
            <p>📧 Email: example@email.com</p>
            <p>📱 Phone: +880 XXXXX-XXXXX</p>
          </div>
        </div>

        <div className="about-footer">
          <Link to="/" className="back-home-btn">
            ← Back to Home
          </Link>
          <div className="copyright">
            © 2024 Explorer App. All rights reserved.
          </div>
        </div>
      </div>

      <style>{`
        .about-container {
          padding: 40px 20px;
          background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
          min-height: calc(100vh - 70px);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .about-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .about-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .about-title {
          font-size: 2.8rem;
          font-weight: 800;
          background: linear-gradient(90deg, #00b4db, #00d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 10px;
        }

        .about-subtitle {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.2rem;
        }

        .about-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 25px;
          transition: transform 0.3s ease;
        }

        .about-card:hover {
          transform: translateY(-5px);
        }

        .section-title {
          color: #00d4ff;
          font-size: 1.5rem;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .about-text {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.05rem;
          line-height: 1.6;
          margin: 0;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 15px;
          background: rgba(255, 255, 255, 0.05);
          padding: 15px;
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .feature-item:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .feature-icon {
          font-size: 24px;
        }

        .feature-text {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.95rem;
        }

        .developer-info {
          display: grid;
          gap: 15px;
        }

        .info-item {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .info-label {
          color: #00b4db;
          font-weight: 600;
          min-width: 120px;
        }

        .info-value {
          color: rgba(255, 255, 255, 0.9);
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 15px;
        }

        .tech-item {
          background: rgba(0, 180, 219, 0.2);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .tech-item:hover {
          background: rgba(0, 180, 219, 0.3);
          transform: translateY(-2px);
        }

        .contact-info {
          margin-top: 15px;
        }

        .contact-info p {
          color: rgba(255, 255, 255, 0.9);
          margin: 8px 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .about-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 40px;
          padding-top: 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          flex-wrap: wrap;
          gap: 20px;
        }

        .back-home-btn {
          background: rgba(0, 180, 219, 0.2);
          color: white;
          text-decoration: none;
          padding: 12px 24px;
          border-radius: 10px;
          font-weight: 500;
          transition: all 0.3s ease;
          border: 1px solid rgba(0, 180, 219, 0.3);
        }

        .back-home-btn:hover {
          background: rgba(0, 180, 219, 0.3);
          transform: translateX(-5px);
        }

        .copyright {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .about-title {
            font-size: 2.2rem;
          }

          .about-subtitle {
            font-size: 1rem;
          }

          .about-card {
            padding: 25px 20px;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .info-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
          }

          .about-footer {
            flex-direction: column;
            text-align: center;
          }

          .back-home-btn {
            width: 100%;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .about-container {
            padding: 20px 15px;
          }

          .about-title {
            font-size: 1.8rem;
          }

          .section-title {
            font-size: 1.3rem;
          }

          .tech-stack {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}

export default About;
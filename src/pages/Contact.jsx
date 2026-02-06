import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset success message after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact-container">
      <div className="contact-content">
        <div className="contact-header">
          <h1 className="contact-title">Get in Touch</h1>
          <p className="contact-subtitle">Have questions? We'd love to hear from you</p>
        </div>

        <div className="contact-grid">
          {/* Contact Information Card */}
          <div className="contact-info-card">
            <div className="info-header">
              <h2 className="info-title">📞 Contact Information</h2>
              <p className="info-subtitle">Feel free to reach out to us</p>
            </div>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-text">
                  <h3>Our Location</h3>
                  <p>Dhaka, Bangladesh</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div className="contact-text">
                  <h3>Email Address</h3>
                  <p>anowermail5@gmail.com</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📱</div>
                <div className="contact-text">
                  <h3>Phone Number</h3>
                  <p>01780384744</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">🕒</div>
                <div className="contact-text">
                  <h3>Working Hours</h3>
                  <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="developer-info">
              <h3 className="dev-title">👨‍💻 About Developer</h3>
              <div className="dev-details">
                <p><strong>Name:</strong>Anower Hossain</p>
                <p><strong>Class Roll:</strong> 02</p>
                <p><strong>Course:</strong> React Assignment</p>
                <p><strong>Submitted To:</strong> Muktar Mridha Sir</p>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="contact-form-card">
            <h2 className="form-title">Send us a Message</h2>
            
            {submitted && (
              <div className="success-message">
                ✅ Thank you for your message! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="What is this regarding?"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Write your message here..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                <span className="btn-icon">📤</span>
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Quick Links */}
        <div className="quick-links-card">
          <h3 className="links-title">🔗 Quick Links</h3>
          <div className="links-grid">
            <Link to="/" className="link-item">
              <span className="link-icon">🏠</span>
              <div className="link-text">
                <h4>Home Page</h4>
                <p>Return to the main page</p>
              </div>
            </Link>

            <Link to="/todos" className="link-item">
              <span className="link-icon">📋</span>
              <div className="link-text">
                <h4>Todos</h4>
                <p>Manage your tasks</p>
              </div>
            </Link>

            <Link to="/posts" className="link-item">
              <span className="link-icon">📰</span>
              <div className="link-text">
                <h4>Posts</h4>
                <p>Explore articles</p>
              </div>
            </Link>

            <Link to="/about" className="link-item">
              <span className="link-icon">ℹ️</span>
              <div className="link-text">
                <h4>About</h4>
                <p>Learn more about us</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="contact-footer">
          <Link to="/" className="back-home-btn">
            ← Back to Home
          </Link>
          <div className="copyright">
            © 2024 Anower Explorer App. All rights reserved.
          </div>
        </div>
      </div>

      <style>{`
        .contact-container {
          padding: 40px 20px;
          background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
          min-height: calc(100vh - 70px);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .contact-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .contact-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .contact-title {
          font-size: 2.8rem;
          font-weight: 800;
          background: linear-gradient(90deg, #00b4db, #00d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 10px;
        }

        .contact-subtitle {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.2rem;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 30px;
          margin-bottom: 40px;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Contact Info Card */
        .contact-info-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 30px;
          height: fit-content;
        }

        .info-header {
          margin-bottom: 30px;
        }

        .info-title {
          color: #00d4ff;
          font-size: 1.5rem;
          margin-bottom: 5px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .info-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.95rem;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 25px;
          margin-bottom: 30px;
        }

        .contact-item {
          display: flex;
          gap: 20px;
          align-items: flex-start;
          padding: 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          transition: all 0.3s ease;
        }

        .contact-item:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateX(5px);
        }

        .contact-icon {
          font-size: 24px;
          width: 50px;
          height: 50px;
          background: rgba(0, 180, 219, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-text h3 {
          color: white;
          font-size: 1rem;
          margin: 0 0 5px 0;
        }

        .contact-text p {
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
          font-size: 0.95rem;
        }

        .developer-info {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 15px;
          padding: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .dev-title {
          color: #ffd93d;
          font-size: 1.1rem;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .dev-details p {
          color: rgba(255, 255, 255, 0.9);
          margin: 8px 0;
          font-size: 0.9rem;
        }

        .dev-details strong {
          color: #00d4ff;
        }

        /* Contact Form Card */
        .contact-form-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 30px;
        }

        .form-title {
          color: white;
          font-size: 1.5rem;
          margin-bottom: 25px;
        }

        .success-message {
          background: rgba(76, 217, 100, 0.2);
          border: 1px solid rgba(76, 217, 100, 0.3);
          color: #4cd964;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 25px;
          text-align: center;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-label {
          color: rgba(255, 255, 255, 0.9);
          font-weight: 500;
          font-size: 14px;
        }

        .form-input,
        .form-textarea {
          padding: 16px 20px;
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: rgba(0, 180, 219, 0.5);
          background: rgba(255, 255, 255, 0.1);
          box-shadow: 0 0 0 3px rgba(0, 180, 219, 0.1);
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .form-textarea {
          resize: vertical;
          min-height: 120px;
          font-family: 'Inter', sans-serif;
        }

        .submit-btn {
          background: linear-gradient(135deg, #00b4db 0%, #0083b0 100%);
          color: white;
          border: none;
          padding: 18px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
          margin-top: 10px;
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 180, 219, 0.4);
        }

        /* Quick Links */
        .quick-links-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 40px;
        }

        .links-title {
          color: #00d4ff;
          font-size: 1.3rem;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .links-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }

        .link-item {
          display: flex;
          gap: 15px;
          align-items: center;
          padding: 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .link-item:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-5px);
        }

        .link-icon {
          font-size: 24px;
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .link-text h4 {
          color: white;
          font-size: 1rem;
          margin: 0 0 5px 0;
        }

        .link-text p {
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
          font-size: 0.85rem;
        }

        /* Footer */
        .contact-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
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

        /* Responsive */
        @media (max-width: 768px) {
          .contact-title {
            font-size: 2.2rem;
          }

          .contact-subtitle {
            font-size: 1rem;
          }

          .contact-grid {
            gap: 20px;
          }

          .contact-info-card,
          .contact-form-card,
          .quick-links-card {
            padding: 25px 20px;
          }

          .contact-item {
            padding: 15px;
          }

          .links-grid {
            grid-template-columns: 1fr;
          }

          .contact-footer {
            flex-direction: column;
            text-align: center;
          }

          .back-home-btn {
            width: 100%;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .contact-container {
            padding: 20px 15px;
          }

          .contact-title {
            font-size: 1.8rem;
          }

          .form-title {
            font-size: 1.3rem;
          }

          .info-title {
            font-size: 1.3rem;
          }

          .contact-icon {
            width: 40px;
            height: 40px;
            font-size: 20px;
          }

          .link-icon {
            width: 40px;
            height: 40px;
            font-size: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default Contact;
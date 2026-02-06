import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{
      textAlign: 'center',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      background: '#060b10', // Deep Industrial Dark
      backgroundImage: `
        radial-gradient(circle at 20% 30%, rgba(0, 212, 255, 0.05) 0%, transparent 40%),
        radial-gradient(circle at 80% 70%, rgba(0, 131, 176, 0.05) 0%, transparent 40%)
      `,
      minHeight: '100vh',
      padding: '120px 20px 60px', // More space for the fixed navbar
      color: 'white',
      overflowX: 'hidden'
    }}>

      {/* Hero Section */}
      <div style={{ marginBottom: '60px', animation: 'fadeInDown 1s ease-out' }}>
        <h1 style={{
          fontSize: '4rem',
          fontWeight: '800',
          marginBottom: '15px',
          background: 'linear-gradient(to bottom, #ffffff 0%, #94a3b8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-1px'
        }}>
          Future-Ready <span style={{ color: '#00d4ff', WebkitTextFillColor: 'initial' }}>Energy</span>
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: '#94a3b8',
          maxWidth: '700px',
          margin: '0 auto',
          lineHeight: '1.8',
          fontWeight: '500'
        }}>
          Powering the next generation of sustainable infrastructure with
          intelligent wind energy management and monitoring systems.
        </p>
      </div>

      {/* Corporate Info Card (Clean Design) */}
      <div className="info-card" style={{
        background: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        padding: '40px',
        maxWidth: '600px',
        margin: '0 auto 60px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        animation: 'fadeInUp 1s ease-out 0.3s both'
      }}>
        <div style={{ fontSize: '12px', letterSpacing: '3px', color: '#00d4ff', marginBottom: '25px', fontWeight: '700' }}>
          PROJECT DOCUMENTATION
        </div>
        <div style={{ display: 'grid', gap: '20px', textAlign: 'left' }}>
          {[
            { label: 'ENGINEER', value: 'Anower Hossain' },
            { label: 'SYSTEM ID', value: 'Roll: 02' },
            { label: 'SUPERVISOR', value: 'Muktar Mridha Sir' },
            { label: 'PLATFORM', value: 'React Wind Interface' }
          ].map((item, idx) => (
            <div key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#475569', fontSize: '13px', fontWeight: '600' }}>{item.label}</span>
              <span style={{ color: '#f1f5f9', fontSize: '15px', fontWeight: '600' }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px',
        maxWidth: '1000px',
        margin: '0 auto 80px',
      }}>
        <Link to="/todos" style={{ textDecoration: 'none' }}>
          <div className="hover-card" style={cardStyle}>
            <div style={iconCircleStyle}>📊</div>
            <h3 style={cardTitleStyle}>Management Portal</h3>
            <p style={cardSubStyle}>Monitor real-time system tasks and operational todos.</p>
          </div>
        </Link>

        <Link to="/posts" style={{ textDecoration: 'none' }}>
          <div className="hover-card" style={cardStyle}>
            <div style={iconCircleStyle}>🌐</div>
            <h3 style={cardTitleStyle}>Global Insights</h3>
            <p style={cardSubStyle}>Access technical documentation and industrial news feeds.</p>
          </div>
        </Link>
      </div>

      {/* Modern Tech Badges */}
      <div style={{ animation: 'fadeIn 1.5s ease-out 1s both' }}>
        <p style={{ color: '#475569', fontSize: '12px', fontWeight: '700', letterSpacing: '2px', marginBottom: '20px' }}>POWERED BY STACK</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
          {['React 18', 'Router v6', 'Framer Motion', 'Wind-CSS'].map(tech => (
            <span key={tech} style={{
              padding: '8px 20px',
              borderRadius: '100px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              fontSize: '13px',
              color: '#94a3b8'
            }}>{tech}</span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .hover-card {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hover-card:hover {
          background: rgba(255, 255, 255, 0.05) !important;
          transform: translateY(-10px);
          border-color: rgba(0, 212, 255, 0.3) !important;
        }
      `}</style>
    </div>
  );
}

// Internal styles for cleaner code
const cardStyle = {
  background: 'rgba(255, 255, 255, 0.02)',
  borderRadius: '24px',
  padding: '40px',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  textAlign: 'left',
  height: '100%'
};

const iconCircleStyle = {
  width: '50px', height: '50px', background: 'rgba(0, 212, 255, 0.1)',
  borderRadius: '12px', display: 'grid', placeItems: 'center',
  fontSize: '24px', marginBottom: '20px'
};

const cardTitleStyle = { color: 'white', margin: '0 0 10px 0', fontSize: '1.25rem' };
const cardSubStyle = { color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 };

export default Home;
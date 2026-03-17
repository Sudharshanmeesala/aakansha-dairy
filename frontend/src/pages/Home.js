import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaHeart, FaAward } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh & Pure Dairy from Aakansha</h1>
          <p>Where tradition meets purity. Our family farm delivers the finest milk and handcrafted desi ghee, untouched by industrial processes.</p>
          <Link to="/products" className="btn btn-primary">Explore Products</Link>
        </div>
      </section>

      {/* Promise Section */}
      <section style={{ padding: '60px 0', background: 'var(--background-light)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '36px' }}>Our Promise</h2>
          <p style={{ textAlign: 'center', fontSize: '20px', color: 'var(--primary-color)', marginBottom: '40px' }}>
            From our pastures to your table — pure, fresh, natural.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <FaLeaf style={{ fontSize: '48px', color: 'var(--primary-color)', marginBottom: '20px' }} />
              <h3 style={{ marginBottom: '15px' }}>100% Natural</h3>
              <p>No preservatives, no additives — just pure milk from healthy, free-range cows.</p>
            </div>
            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <FaAward style={{ fontSize: '48px', color: 'var(--primary-color)', marginBottom: '20px' }} />
              <h3 style={{ marginBottom: '15px' }}>Premium Quality</h3>
              <p>Rigorous quality testing at every stage ensures the finest dairy products.</p>
            </div>
            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <FaHeart style={{ fontSize: '48px', color: 'var(--primary-color)', marginBottom: '20px' }} />
              <h3 style={{ marginBottom: '15px' }}>Made with Love</h3>
              <p>A family tradition of care and craftsmanship passed down through generations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>A legacy of purity, rooted in Indian soil</h2>
              <p style={{ fontSize: '18px', color: 'var(--text-light)', marginBottom: '20px' }}>
                Nestled in the verdant countryside of India, Aakansha Dairy is a family-owned farm dedicated to producing the purest milk and traditional desi ghee. Our cows graze freely on natural pastures, and every drop of milk is handled with the utmost care and hygiene.
              </p>
              <Link to="/about" className="btn btn-outline">Learn More</Link>
            </div>
            <div>
              <img src="/images/about-farm.jpg" alt="Our Farm" style={{ width: '100%', borderRadius: 'var(--border-radius)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Ghee Section */}
      <section style={{ padding: '60px 0', background: 'var(--background-light)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
            <div>
              <img src="/images/ghee-product.jpg" alt="Traditional Desi Ghee" style={{ width: '100%', borderRadius: 'var(--border-radius)' }} />
            </div>
            <div>
              <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>Liquid Gold: Traditional Desi Ghee</h2>
              <p style={{ fontSize: '18px', color: 'var(--text-light)', marginBottom: '20px' }}>
                Crafted using age-old methods — slow-churned butter, gently clarified over a low flame. The result is pure, aromatic ghee that carries the essence of our heritage.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '30px' }}>
                <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
                  <h3 style={{ color: 'var(--primary-color)', fontSize: '32px' }}>15+</h3>
                  <p>Years of Experience</p>
                </div>
                <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
                  <h3 style={{ color: 'var(--primary-color)', fontSize: '32px' }}>50+</h3>
                  <p>Happy Families Daily</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

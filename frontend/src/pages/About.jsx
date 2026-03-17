import React from 'react';
import { FaLeaf, FaHeart, FaAward, FaHorse, FaTint, FaClock } from 'react-icons/fa';

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(rgba(46, 125, 50, 0.9), rgba(27, 94, 32, 0.9)), url(/images/dairy-farm.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Our Story</h1>
          <p style={{ fontSize: '20px', maxWidth: '800px', margin: '0 auto' }}>
            A legacy of purity, rooted in Indian soil for over 15 years
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section style={{ padding: '60px 20px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>A Family Tradition</h2>
              <p style={{ fontSize: '18px', color: 'var(--text-light)', marginBottom: '20px' }}>
                Aakansha Dairy began as a small family farm in the heart of India. For generations, we have been dedicated to the art of producing pure, natural dairy products using traditional methods passed down through our family.
              </p>
              <p style={{ fontSize: '18px', color: 'var(--text-light)', marginBottom: '20px' }}>
                Our cows graze freely on lush green pastures, enjoying a natural diet that results in rich, nutritious milk. Every drop is handled with care, ensuring that the purity and goodness reach your table just as nature intended.
              </p>
              <p style={{ fontSize: '18px', color: 'var(--text-light)' }}>
                Today, we serve over 50 families daily, providing them with fresh milk and handcrafted desi ghee that carries the essence of our heritage.
              </p>
            </div>
            <div>
              <img src="/images/cow-pasture.jpg" alt="Cows grazing" style={{ width: '100%', borderRadius: 'var(--border-radius)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section style={{ padding: '60px 20px', background: 'var(--background-light)' }}>
        <div className="container">
          <h2 style={{ fontSize: '36px', textAlign: 'center', marginBottom: '40px' }}>Our Values</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <div style={{
                background: '#e8f5e9',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px'
              }}>
                <FaLeaf size={40} color="var(--primary-color)" />
              </div>
              <h3 style={{ marginBottom: '15px' }}>100% Natural</h3>
              <p>No preservatives, no additives — just pure milk from healthy, free-range cows.</p>
            </div>

            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <div style={{
                background: '#e8f5e9',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px'
              }}>
                <FaHeart size={40} color="var(--primary-color)" />
              </div>
              <h3 style={{ marginBottom: '15px' }}>Made with Love</h3>
              <p>A family tradition of care and craftsmanship passed down through generations.</p>
            </div>

            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <div style={{
                background: '#e8f5e9',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px'
              }}>
                <FaAward size={40} color="var(--primary-color)" />
              </div>
              <h3 style={{ marginBottom: '15px' }}>Premium Quality</h3>
              <p>Rigorous quality testing at every stage ensures the finest dairy products.</p>
            </div>

            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <div style={{
                background: '#e8f5e9',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px'
              }}>
                <FaHorse size={40} color="var(--primary-color)" />
              </div>
                            <h3 style={{ marginBottom: '15px' }}>Ethical Farming</h3>
              <p>Our cows are treated with love and respect, grazing freely on natural pastures.</p>
            </div>

            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <div style={{
                background: '#e8f5e9',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px'
              }}>
                <FaTint size={40} color="var(--primary-color)" />
              </div>
              <h3 style={{ marginBottom: '15px' }}>Fresh Daily</h3>
              <p>Milk is delivered fresh every morning, straight from our farm to your doorstep.</p>
            </div>

            <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
              <div style={{
                background: '#e8f5e9',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px'
              }}>
                <FaClock size={40} color="var(--primary-color)" />
              </div>
              <h3 style={{ marginBottom: '15px' }}>Traditional Methods</h3>
              <p>Using age-old techniques to preserve the authentic taste and nutrition.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section style={{ padding: '60px 20px' }}>
        <div className="container">
          <h2 style={{ fontSize: '36px', textAlign: 'center', marginBottom: '40px' }}>Our Process</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: 'var(--primary-color)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>1</div>
              <h3>Free Grazing</h3>
              <p>Our cows graze freely on natural, chemical-free pastures, ensuring the highest quality milk.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: 'var(--primary-color)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>2</div>
              <h3>Hand Milking</h3>
              <p>Traditional hand milking methods ensure the cows are comfortable and milk is handled with care.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: 'var(--primary-color)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>3</div>
              <h3>Quality Testing</h3>
              <p>Every batch undergoes rigorous quality testing to ensure purity and freshness.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: 'var(--primary-color)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>4</div>
              <h3>Fresh Delivery</h3>
              <p>Early morning delivery ensures you receive the freshest milk every day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        background: 'var(--primary-color)',
        color: 'white',
        padding: '60px 20px'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '30px',
            textAlign: 'center'
          }}>
            <div>
              <h2 style={{ fontSize: '48px', marginBottom: '10px' }}>15+</h2>
              <p style={{ fontSize: '18px' }}>Years of Experience</p>
            </div>
            <div>
              <h2 style={{ fontSize: '48px', marginBottom: '10px' }}>50+</h2>
              <p style={{ fontSize: '18px' }}>Happy Families Daily</p>
            </div>
            <div>
              <h2 style={{ fontSize: '48px', marginBottom: '10px' }}>100%</h2>
              <p style={{ fontSize: '18px' }}>Natural Products</p>
            </div>
            <div>
              <h2 style={{ fontSize: '48px', marginBottom: '10px' }}>0</h2>
              <p style={{ fontSize: '18px' }}>Preservatives Used</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section style={{ padding: '60px 20px' }}>
        <div className="container">
          <h2 style={{ fontSize: '36px', textAlign: 'center', marginBottom: '40px' }}>Visit Our Farm</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '40px',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{ marginBottom: '20px' }}>Aakansha Dairy Farm</h3>
              <p style={{ marginBottom: '10px' }}><strong>Address:</strong></p>
              <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>
                123 Dairy Farm Road,<br />
                Green Pastures Village,<br />
                Near City Forest,<br />
                India - 500001
              </p>
              <p style={{ marginBottom: '10px' }}><strong>Contact:</strong></p>
              <p style={{ color: 'var(--text-light)', marginBottom: '5px' }}>Phone: +91 98765 43210</p>
              <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>Email: farm@aakanshadairy.com</p>
              <p style={{ marginBottom: '10px' }}><strong>Farm Visit Hours:</strong></p>
              <p style={{ color: 'var(--text-light)' }}>Saturday & Sunday: 9:00 AM - 4:00 PM</p>
              <p style={{ color: 'var(--text-light)' }}>Please call ahead to schedule your visit</p>
            </div>
            <div>
              <div style={{
                background: '#f0f0f0',
                height: '300px',
                borderRadius: 'var(--border-radius)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999'
              }}>
                [Map Location]
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;


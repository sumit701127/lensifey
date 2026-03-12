import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section className="about">

      {/* Header Section */}
      <div className="about-header">
        <h2>About Lensifey</h2>
        <p className="subtitle">See Better. Look Better.</p>
      </div>

      {/* About Intro */}
      <div className="about-intro">
        <p>
          Lensifey is a modern eyewear platform designed to bring together 
          fashion, comfort, and advanced vision technology. Our goal is to 
          make high-quality eyewear accessible, stylish, and affordable for everyone.
        </p>
        <p>
          From trendy sunglasses to precision prescription glasses, Lensifey 
          offers a wide range of eyewear crafted to enhance both your vision 
          and your personality.
        </p>
      </div>

      {/* Eyewear Types */}
      <div className="about-eyewear">
        <h3>Our Eyewear Collection</h3>

        <div className="eyewear-grid">

          <div className="eyewear-card">
            <h4>👓 Eyeglasses</h4>
            <p>
              Stylish prescription glasses designed for daily comfort and 
              crystal-clear vision.
            </p>
          </div>

          <div className="eyewear-card">
            <h4>🕶 Sunglasses</h4>
            <p>
              Premium sunglasses that protect your eyes from harmful UV rays 
              while keeping you fashionable.
            </p>
          </div>

          <div className="eyewear-card">
            <h4>💧 Contact Lenses</h4>
            <p>
              Comfortable and lightweight contact lenses for clear vision 
              without frames.
            </p>
          </div>

          <div className="eyewear-card">
            <h4>💻 Computer Glasses</h4>
            <p>
              Blue-light blocking glasses designed to reduce digital eye strain 
              from long screen usage.
            </p>
          </div>

          <div className="eyewear-card">
            <h4>👦 Kids Eyewear</h4>
            <p>
              Durable and stylish glasses specially designed for kids with 
              active lifestyles.
            </p>
          </div>

          <div className="eyewear-card">
            <h4>🧰 Accessories</h4>
            <p>
              Lens cleaners, cases, and maintenance kits to keep your eyewear 
              safe and spotless.
            </p>
          </div>

        </div>
      </div>

      {/* Why Choose Lensifey */}
      <div className="selection-guide">
        <h3>Why Choose Lensifey?</h3>

        <div className="guide-tips">

          <div className="tip">
            <span className="tip-icon">🎯</span>
            <p>
              <strong>Precision Vision:</strong> High-quality lenses for clear 
              and accurate eyesight.
            </p>
          </div>

          <div className="tip">
            <span className="tip-icon">🕶</span>
            <p>
              <strong>Modern Designs:</strong> Trendy frames inspired by global 
              fashion.
            </p>
          </div>

          <div className="tip">
            <span className="tip-icon">⚡</span>
            <p>
              <strong>Lightweight Comfort:</strong> Frames designed for all-day 
              comfort.
            </p>
          </div>

          <div className="tip">
            <span className="tip-icon">💰</span>
            <p>
              <strong>Affordable Pricing:</strong> Premium eyewear at prices 
              everyone can afford.
            </p>
          </div>

        </div>
      </div>

      {/* Care Section */}
      <div className="care-section">
        <h3>Eyewear Care Tips</h3>

        <ul className="care-list">
          <li>🧼 Clean lenses using a microfiber cloth.</li>
          <li>📦 Always store glasses in a protective case.</li>
          <li>🚫 Avoid placing lenses face-down.</li>
          <li>🌡 Keep glasses away from extreme heat.</li>
        </ul>
      </div>

      {/* Closing */}
      <div className="about-footer">
        <p className="closing-statement">
          At <strong>Lensifey</strong>, we believe eyewear is more than just 
          vision correction — it is a statement of style and confidence. 
          Explore our collection and find the perfect frame that reflects 
          your personality.
        </p>
      </div>

    </section>
  );
};

export default About;
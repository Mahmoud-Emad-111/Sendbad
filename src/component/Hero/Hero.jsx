import React from "react";
import {
  FaEye,
  FaCalendarAlt,
  FaMedal,
  FaPaintBrush,
  FaShieldAlt,
  FaHeadset,
  FaTruck,
} from "react-icons/fa";
import '../style.css';

const Hero = () => {
  return (
    <section className="hero" id="home" data-aos="fade-up">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>مطبخك المثالي يبدأ هنا</h1>
            <p className="hero-desc">
              نقدم لك أفضل تصاميم المطابخ بأحدث المواصفات العالمية، مع ضمان
              الجودة والخدمة المتميزة لعملائنا الكرام
            </p>
            <div className="hero-actions">
              <a href="#kitchen-models" className="btn btn-primary hero-btn">
                <FaEye />
                <span>تصفح النماذج</span>
              </a>
              <a href="consult.php" className="btn btn-secondary hero-btn">
                <FaCalendarAlt />
                <span>أحجز موعدك الأن</span>
              </a>
            </div>
          </div>

          <div className="hero-images">
            <div className="hero-image-main">
              <img
                src="https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="مطبخ عصري كبير"
              />
            </div>

            <div className="hero-image-overlay">
              <div className="overlay-content">
                <div className="overlay-item">
                  <FaMedal />
                  <span>جودة أوروبية</span>
                </div>
                <div className="overlay-item">
                  <FaPaintBrush />
                  <span>تصاميم عصرية</span>
                </div>
                <div className="overlay-item">
                  <FaShieldAlt />
                  <span>ضمان 10 سنوات</span>
                </div>
                <div className="overlay-item">
                  <FaHeadset />
                  <span>خدمة مابعد البيع</span>
                </div>
                <div className="overlay-item">
                  <FaTruck />
                  <span>التوصيل والتركيب مجاناً</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React, { useState, useEffect, useCallback } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
// import Hero from '../Hero/Hero';

import Contact from '../Contact/Contact';
import Footer from '../Footer/Footer';
// import AboutUsSection from '../About/About';
import AOS from "aos";
import "aos/dist/aos.css";
import logo from '../../assets/imgs/logo.svg'; 
import banner from '../../assets/banner.gif'
import { FaMedal, FaPaintBrush, FaShieldAlt, FaHeadset, FaTruck } from "react-icons/fa";
const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // المدة بالمللي ثانية (زي اللي في CSS)
      easing: "ease", // نفس easing اللي عندك
      once: true, // التأثير يظهر مرة واحدة فقط
    });
  }, []);
  useEffect(() => {
    // ✅ Navbar toggle
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navOverlay = document.querySelector(".nav-overlay");
    const body = document.body;
    
    const toggleMenu = () => {
      navToggle.classList.toggle("active");
      navLinks.classList.toggle("open");
      navOverlay.classList.toggle("active");
      body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
    };

    navToggle?.addEventListener("click", toggleMenu);
    navOverlay?.addEventListener("click", toggleMenu);

    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navLinks.classList.contains("open")) toggleMenu();
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 992 && navLinks.classList.contains("open")) {
        toggleMenu();
      }
    });

    // ✅ Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // ✅ Counters animation
    const counters = document.querySelectorAll(".num");
    const animateCounter = (el, start, end, duration = 2000) => {
      const range = end - start;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(start + range * progress);
        el.textContent = value.toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const start = +el.getAttribute("counter-start") || 0;
            const end = +el.getAttribute("counter-end") || 0;
            animateCounter(el, start, end);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));

    // ✅ Cleanup events on unmount
    return () => {
      navToggle?.removeEventListener("click", toggleMenu);
      navOverlay?.removeEventListener("click", toggleMenu);
      window.removeEventListener("resize", toggleMenu);
    };
  }, []);

  return (
    <>
      {/* Header */}
      <Navbar />

      {/* Marquee */}
      <marquee direction="right">
        السندباد الوكيل الحصري في عُمان لأكبر مُصنّع للمطابخ في العالم OPPEIN
      </marquee>
      <Contact/>

      {/* Hero Section */}
      {/* <section className="hero" id="home" data-aos="fade-up">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>مطبخ أحلامك يبدأ من هنا</h1>
              <p className="hero-desc">
                أفضل تصاميم المطابخ بأحدث المواصفات العالمية، مع ضمان الجودة
                والخدمة المتميزة
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-secondary hero-btn">
                  <i className="fas fa-calendar-alt"></i>
                 سجل الان ولا يفوتك العرض
                </a>
              </div>
            </div>
            <div className="hero-images">
              <div className="hero-image-main">
                <img
                  src={"https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80"}
                  alt="مطبخ عصري كبير"
                />
              </div>
              <div className="hero-image-overlay">
                <div className="overlay-content">
                  <div className="overlay-item">
                    <i className="fas fa-medal"></i>
                    <span>جودة أوروبية</span>
                  </div>
                  <div className="overlay-item">
                    <i className="fas fa-paint-brush"></i>
                    <span>تصاميم عصرية</span>
                  </div>
                  <div className="overlay-item">
                    <i className="fas fa-shield-alt"></i>
                    <span>ضمان 10 سنوات</span>
                  </div>
                  <div className="overlay-item">
                    <i className="fas fa-headset"></i>
                    <span>خدمة مابعد البيع</span>
                  </div>
                  <div className="overlay-item">
                    <i className="fas fa-truck"></i>
                    <span>التوصيل والتركيب مجاناً</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* About Us */}
      {/* <section className="about-us" id="about" data-aos="fade-up">
        <div className="container about-flex">
          <div className="about-content">
            <div className="about-features-grid">
              <div className="about-feature">
                <i className="fas fa-award"></i>
                <div className="num" counter-start="0" counter-end="20">
                  0
                </div>
                <span>سنة خبرة</span>
              </div>
              <div className="about-feature">
                <i className="fas fa-project-diagram"></i>
                <div className="num" counter-start="14900" counter-end="15000">
                  14900
                </div>
                <span> مشروع في أنحاء السلطنة</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Contact/> */}
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/96871155500"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
        title="تواصل عبر واتساب"
      >
        <i className="fab fa-whatsapp"></i>
      </a>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Home;
import React, { useState, useEffect } from 'react';
// يفترض أن صورة اللوجو (logo.svg) تكون في مجلد assets/imgs
import logo from '../../assets/imgs/logo.svg'; 
import '../style.css';
import { Link } from 'react-router-dom';
import Footer from '../Footer/Footer';
const Navbar = ({ url = '#contact' }) => {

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
       <header>
        <nav className="navbar">
          <div className="container nav-flex">
            <a href="/" className="logo">
              <img
                src={logo}
                alt="شعار السندباد"
                className="logo-img"
              />
            </a>
            <button className="nav-toggle" aria-label="فتح القائمة">
              <span></span>
              <span></span>
              <span></span>
            </button>
            <div className="nav-actions">
              <a href={url} className="btn btn-primary">
احجز استشارة مجانية الان              </a>
            </div>
          </div>
        </nav>
        <div className="nav-overlay"></div>
      </header>
    );
};

export default Navbar;
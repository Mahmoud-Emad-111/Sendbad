import React, { useState, useEffect, useCallback } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Hero from '../Hero/Hero';
import KitchenModelsSection from '../ModelCard/ModelCard';
import ProjectStepsSection from '../Project/Project';
import WhyChooseUsSection from '../WhyChooseUs/WhyChooseUs';
import ConsultationSection from '../Consultation/Consultation';
import Contact from '../Contact/Contact';
import Footer from '../Footer/Footer';
import AboutUsSection from '../About/About';
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
    
  useEffect(() => {
    AOS.init({
      duration: 1000, // المدة بالمللي ثانية (زي اللي في CSS)
      easing: "ease", // نفس easing اللي عندك
      once: true, // التأثير يظهر مرة واحدة فقط
    });
  }, []);

  return (
    <div className="home">
        <Navbar/>
        <Hero />
        <AboutUsSection />
        <KitchenModelsSection />
        <ProjectStepsSection />
        <WhyChooseUsSection />
        <ConsultationSection />
        <Contact />
           <Link href="https://wa.me/96871155500" className="whatsapp-float" target="_blank" title="تواصل عبر واتساب">
                <i className="fab fa-whatsapp"></i>
            </Link>
            <Footer />
    </div>
  );
}
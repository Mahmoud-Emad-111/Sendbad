import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../style.css"; // تأكد أنك مستورد نفس ملف الـ CSS اللي فيه التنسيقات العامة

const features = [
  {
    icon: "fas fa-medal",
    title: "جودة عالية",
    desc: "نستخدم أفضل المواد وأحدث التقنيات",
    delay: 0,
  },
  {
    icon: "fas fa-clock",
    title: "التزام بالمواعيد",
    desc: "نلتزم بتسليم مشروعك في الوقت المحدد",
    delay: 100,
  },
  {
    icon: "fas fa-headset",
    title: "دعم مستمر",
    desc: "فريق خدمة العملاء متاح دائماً لمساعدتك",
    delay: 200,
  },
  {
    icon: "fas fa-shield-alt",
    title: "ضمان الجودة",
    desc: "ضمان لمدة 10 سنوات على منتجاتنا",
    delay: 300,
  },
  {
    icon: "fas fa-headset",
    title: "خدمة ما بعد البيع",
    desc: "نقدم لك خدمة ما بعد البيع لضمان راحتك ورضاك التام بعد التركيب.",
    delay: 400,
  },
];

const WhyChooseUsSection = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, offset: 60 });
  }, []);

  return (
    <section className="why-choose-us" id="why-us" data-aos="fade-up">
      <div className="container">
        <h2>لماذا تختارنا</h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              data-aos="zoom-in"
              data-aos-delay={feature.delay}
            >
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;

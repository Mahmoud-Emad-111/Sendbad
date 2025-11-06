import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
// import "@fortawesome/fontawesome-free/css/all.min.css";
// import "./Footer.css";
import '../style.css';
import logo from '../../assets/imgs/logo.svg'; 

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
<footer data-aos="fade-up">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <img
                src={logo}
                alt="شعار السندباد"
                className="logo-img"
              />
              <p>
                نحن نقدم أفضل تصاميم المطابخ بأحدث المواصفات العالمية، مع ضمان
                الجودة والخدمة المتميزة لعملائنا الكرام.
              </p>
              <div className="social-links">
                <a
                  href="https://www.facebook.com/profile.php?id=100093349582761"
                  target="_blank"
                  rel="noreferrer"
                  title="فيسبوك"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="https://www.snapchat.com/@sindbad_oppein"
                  target="_blank"
                  rel="noreferrer"
                  title="سناب شات"
                >
                  <i className="fab fa-snapchat"></i>
                </a>
                <a
                  href="https://www.tiktok.com/@sindbad.oppein"
                  target="_blank"
                  rel="noreferrer"
                  title="تيك توك"
                >
                  <i className="fab fa-tiktok"></i>
                </a>
                <a
                  href="https://www.instagram.com/sindbad.oppein/"
                  target="_blank"
                  rel="noreferrer"
                  title="انستغرام"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="https://www.linkedin.com/company/sindbad-oman/"
                  target="_blank"
                  rel="noreferrer"
                  title="لينكد إن"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            <div className="footer-links">
              <div className="footer-column">
                {/* <h4>روابط سريعة</h4> */}
                {/* <ul>
                  <li>
                      <a href="/consult">احجز موعدك الآن</a>
                    </li>
                </ul> */}
              </div>
              <div className="footer-column">
                <h4>تواصل معنا</h4>
                <ul>
                  <li>
                    <a href="tel:+96871155500">
                      <i className="fas fa-phone"></i>
                      <span dir="ltr">+968 7115 5500</span>
                    </a>
                  </li>
                  <li>
                    <a href="tel:+96871155577">
                      <i className="fas fa-phone"></i>
                      <span dir="ltr">+968 7115 5577</span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:info@sindbad.om">
                      <i className="fas fa-envelope"></i>
                      info@sindbad.om
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://maps.google.com/?q=المعبيلة+السابعة+مسقط"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fas fa-map-marker-alt"></i>
                      المعبيلة – العذيبة - عبري - ابراء - صلالة
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/96871155500" target="_blank" rel="noreferrer">
                      <i className="fab fa-whatsapp"></i>
                      تواصل عبر واتساب
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2025 السندباد – الوكيل الحصري لـ أوپين | جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
  );
};

export default Footer;

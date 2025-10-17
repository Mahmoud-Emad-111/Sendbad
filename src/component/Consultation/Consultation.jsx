import React from 'react';
import '../style.css';
const ConsultationSection = () => {
    return (
 <section className="consultation" id="consult" data-aos="fade-up">
      <div className="container">
        <div className="consultation-content">
          <h2>ابدأ مشروع مطبخك المثالي اليوم</h2>
          <p>احصل على استشارة مجانية من خبرائنا وابدأ رحلة تصميم مطبخك المثالي</p>
          <a href="/consult" className="btn btn-primary consultation-btn">
            <i className="fas fa-calendar-check"></i>
            اطلب استشارة مجانية
          </a>
        </div>
      </div>
    </section>
    );
};

export default ConsultationSection;
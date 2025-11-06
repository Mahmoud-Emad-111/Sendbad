import React from 'react';
import '../style.css';
import Footer from '../Footer/Footer';
import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';

const ThankYou = () => {
  return (
    <div className="thankyou-page">
      <Navbar url='/'/>
      <div className="" style={{ padding: '4rem 0px  ', textAlign: 'center' }}>
        <div className="thankyou-card">
          <h1>تم تسجيل طلبك </h1>
          <p style={{ fontSize: '1.125rem', marginTop: '1rem', lineHeight: '1.6' }}>
          شكرًا لتواصلكم معنا، سيقوم أحد ممثلينا بالتواصل معكم بخصوص استفساركم
 
          </p>

          <div style={{ marginTop: '2rem' }}>
            <Link to="/" className="btn btn-secondary">
              العودة للرئيسية
            </Link>
            {/* <Link to="/" className="btn btn-primary" style={{ marginLeft: 12 }}>
              طلب استشارة إضافية
            </Link> */}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ThankYou;

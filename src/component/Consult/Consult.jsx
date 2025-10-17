import React, { useState } from "react";
import "../style.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import https from "../https";

const ConsultationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    state: "",
    branch: "",
    budget: "",
  });

  const [isPopupVisible, setPopupVisible] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // هنا تقدر تبعت البيانات للباك إند
      // مثال:
      // const response = await fetch('admin/functions/send_consultation.php', {
      //   method: 'POST',
      //   body: JSON.stringify(formData),
      // });

      https.post('Consultation/Store', formData).then((response) => {
        console.log(response);
        if (response.status === 201) {
          setPopupVisible(true);
          setTimeout(() => setPopupVisible(false), 3000);
          setFormData({
            name: "",
            phone: "",
            state: "",
            branch: "",
            budget: "",
          });
        } 
      }).catch((error) => {
        console.error("There was an error!", error);
      });
      console.log("Form submitted:", formData);

      // إظهار الـ popup
 
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="consultation-form" data-aos="fade-up">
        <Navbar />
        <div className="container">
          <div className="form-grid">
            <div className="form-content">
              <h1>طلب استشارة مجانية</h1>
              <p>
                نقدم لك استشارة مجانية من خبرائنا لتصميم مطبخك المثالي. املأ
                النموذج وسنتواصل معك في أقرب وقت.
              </p>
              <div className="form-features">
                <div className="feature">
                  <i className="fas fa-check-circle"></i>
                  <span>استشارة مجانية</span>
                </div>
                <div className="feature">
                  <i className="fas fa-clock"></i>
                  <span>رد سريع خلال 24 ساعة</span>
                </div>
              </div>
            </div>

            <div className="form-container">
              <form id="consultationForm" onSubmit={handleSubmit}>
                <div className="form-step active" data-step="1">
                  <div className="form-group">
                    <label htmlFor="name">الاسم</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">رقم الهاتف</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="state">الولاية</label>
                    <select
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                    >
                      <option value="">اختر الولاية</option>
                      <optgroup label="محافظة مسقط">
                        <option value="مسقط">مسقط</option>
                        <option value="مطرح">مطرح</option>
                        <option value="بوشر">بوشر</option>
                        <option value="السيب">السيب</option>
                        <option value="العامرات">العامرات</option>
                        <option value="قريات">قريات</option>
                      </optgroup>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="branch">أقرب فرع</label>
                    <select
                      id="branch"
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                      required
                    >
                      <option value="">اختر الفرع</option>
                      <option value="المعبيلة - مسقط">المعبيلة - مسقط</option>
                      <option value="عبري">عبري</option>
                      <option value="ابراء">ابراء</option>
                      <option value="صلالة">صلالة</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="Budget">الميزانية المتوقعة</label>
                    <select
                      id="Budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      required
                    >
                      <option value="">اختر الميزانية</option>
                      <option value="من 2500 إلى 3500 ريال عماني">
                        من 2500 إلى 3500 ريال عماني
                      </option>
                      <option value="من 3500 إلى 5500 ريال عماني">
                        من 3500 إلى 5500 ريال عماني
                      </option>
                      <option value="من 5500 إلى 10000 ريال عماني">
                        من 5500 إلى 10000 ريال عماني
                      </option>
                      <option value="أكثر من 10000 ريال عماني">
                        أكثر من 10000 ريال عماني
                      </option>
                    </select>
                  </div>

                  <div className="form-navigation">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <i className="fas fa-spinner fa-spin"></i> جاري الإرسال...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-paper-plane"></i> إرسال الطلب
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* ✅ Success Popup */}
      {isPopupVisible && (
        <div className="success-popup active">
          <i className="fas fa-check-circle"></i>
          <h3>تم إرسال طلبك بنجاح!</h3>
          <p>سنتواصل معك في أقرب وقت</p>
        </div>
      )}
    </>
  );
};

export default ConsultationForm;

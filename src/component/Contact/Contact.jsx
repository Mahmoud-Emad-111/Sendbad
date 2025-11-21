import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../style.css";
import https from "../https";
import { FaPaperPlane } from "react-icons/fa";
import video from '../../assets/imgs/sindbad_vid.mp4';
import { useNavigate } from 'react-router-dom';
import banner from '../../assets/banner website3.jpg'

export default function Contact() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    branch: "",
    budget: "",
  });

  const [status, setStatus] = useState("");
  const [isSubmitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      // allow digits only and limit to 8 characters (Oman numbers)
      const digits = value.replace(/\D+/g, '').slice(0, 8);
      setFormData({ ...formData, [name]: digits });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return; // prevent double submit
    setSubmitting(true);

    // validate phone: must be exactly 8 digits
        const phoneDigits = (formData.phone || '').replace(/\D+/g, '');
        if (phoneDigits.length !== 8) {
          setStatus('رقم الهاتف يجب أن يتكون من 8 أرقام (بدون حروف أو رموز).');
          setTimeout(() => setStatus(''), 4000);
          setSubmitting(false);
          return;
        }
        // must start with 7 or 9
        if (!/^[79]/.test(phoneDigits)) {
          setStatus('أرقام الجوال في عمان يجب أن تبدأ بـ 7 أو 9.');
          setTimeout(() => setStatus(''), 4000);
          setSubmitting(false);
          return;
        }

    // build payload with international phone
    const payload = { ...formData, phone: `+968${(formData.phone || '').replace(/\D+/g, '')}` };

    https
      .post("Consultation/Store", payload)
      .then((response) => {
        console.log("Success:", response);
        if (response.status === 201) {
          // Redirect to thank-you page for tracking
          navigate('/thank-you');
          return; // stop further execution
        }
        // if not 201, allow retry
        setStatus("❌ لم يتم إرسال الطلب بنجاح، حاول مرة أخرى.");
        setTimeout(() => setStatus(""), 4000);
      })
      .catch((error) => {
        console.error("Error:", error);
        setStatus("❌ حدث خطأ أثناء الإرسال، حاول مرة أخرى.");
        setTimeout(() => setStatus(""), 4000);
      });
    // re-enable submission after request settles (if component still mounted)
    // note: navigate('/thank-you') will unmount this component so this line
    // will be a no-op in that case; keep here to allow retry on error.
    setTimeout(() => setSubmitting(false), 2000);
  };

  return (
    <section className="contact" id="contact" data-aos="fade-up">
      {/* خلفية الفيديو */}
      <img
        src={banner}
        muted
        autoPlay
        loop
        playsInline
        style={{width:"100%"}}
      ></img>

      <div className="container">
        <div className="contact-grid">
          <div className="contact-form">
            {status && <div id="message-status">{status}</div>}

            <form id="consultationForm" onSubmit={handleSubmit}>
              <div className="form-step active" data-step="1">
                {/* الاسم */}
                <div className="form-group">
                  <label htmlFor="name">الاسم</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="ادخل الاسم بالكامل"
                  />
                </div>

                {/* رقم الهاتف */}
                <div className="form-group">
                  <label htmlFor="phone">رقم الهاتف</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                  
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      inputMode="numeric"
                      pattern="[79]\d{7}"
                      maxLength={8}
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="أدخل رقم الهاتف"
                      required
                      style={{ borderRadius: 6, flex: 1,borderTopLeftRadius: 0,borderBottomLeftRadius:0 }}
                      
                    />
                      <span
                      aria-hidden="true"
                      style={{
                        padding: '0.9rem 0.8rem',
                        background: '#fff',
                        border: '1px solid #e0e0e0',
                        borderRadius: '6px 0 0 6px',
                        color: '#333',
                        fontWeight: 600,
                        marginLeft: '-3px',
                        height:'57.59px'
                      }}
                    >
                      +968
                    </span>
                  </div>
                </div>

                {/* الفروع */}
                <div className="form-group">
                  <label htmlFor="branch">أقرب فرع</label>
                  <select
                    id="branch"
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                    placeholder="اختر الفرع"
                  >
                    <option value="" hidden>
                      اختر الفرع
                    </option>
                    <option value="فرع المعبيلة السابعة">المعبيلة السابعة</option>
                    <option value="فرع العذيبة">العذيبة</option>
                    <option value="فرع عبري">عبري</option>
                    <option value="فرع ابراء">ابراء</option>
                    <option value="فرع صلالة">صلالة</option>
                  </select>
                </div>

                {/* الميزانية */}
                <div className="form-group">
                  <label htmlFor="Budget">الميزانية المتوقعة</label>
                  <select
                    id="Budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    placeholder="اختر الميزانية"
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

                {/* زر الإرسال */}
                <div className="form-navigation">
                  <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i> جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane /> سجل الآن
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
  );
}

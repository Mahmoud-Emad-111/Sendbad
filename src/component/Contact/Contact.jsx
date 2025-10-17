import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
// import "@fortawesome/fontawesome-free/css/all.min.css";
// import "./Contact.css";
import '../style.css';
import https from "../https";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    https.post('Contact/Store', formData).then((response) => {
      console.log(response);
      if (response.status === 200) {
        setStatus("✅ تم إرسال الرسالة بنجاح!");
        setFormData({ name: "", phone: "", message: "" });
        setTimeout(() => setStatus(""), 4000);
      } 
    }).catch((error) => {
      console.error("There was an error!", error);
      setStatus("❌ حدث خطأ أثناء إرسال الرسالة. حاول مرة أخرى.");
      setTimeout(() => setStatus(""), 4000);
    });
    // هنا ممكن تبعت البيانات للباك إند (Laravel أو Email API)
    console.log("Form Data:", formData);

    setStatus("✅ تم إرسال الرسالة بنجاح!");
    setFormData({ name: "", phone: "", message: "" });

    setTimeout(() => setStatus(""), 4000);
  };

  return (
    <section className="contact" id="contact" data-aos="fade-up">
      <div className="container">
        <div className="contact-grid">
          {/* قسم المعلومات */}
          <div className="contact-info">
            <h2>تواصل معنا</h2>
            <p>نحن هنا لمساعدتك في تحقيق حلم مطبخك المثالي</p>

            <div className="contact-details">
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>العنوان:</strong>
                  <p>المعبيلة - عبري - ابراء - صلالة</p>
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <div>
                  <strong>الهاتف:</strong>
                  <p>
                    <a href="tel:+96871155500" dir="ltr">
                      +968 7115 5500
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <strong>البريد الإلكتروني:</strong>
                  <p>
                    <a href="mailto:info@sindbad.om">info@sindbad.om</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* قسم الفورم */}
          <div className="contact-form">
            {status && <div className="message-status alert-success">{status}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="الاسم"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  style={{ direction: "ltr", textAlign: "right" }}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="رقم الهاتف"
                  required
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="رسالتك"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                <i className="fas fa-paper-plane"></i> إرسال
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

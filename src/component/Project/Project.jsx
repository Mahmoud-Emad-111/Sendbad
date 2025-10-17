import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../style.css"; // تأكد إنه نفس ملف CSS الأصلي للموقع

const steps = [
  {
    number: "01",
    title: "جمع المعلومات من العميل",
    desc: "نستمع لاحتياجاتك ونحدد متطلبات مشروعك في الأثاث أو المطبخ.",
    delay: 0,
  },
  {
    number: "02",
    title: "مرحلة التصميم",
    desc: "نعد لك تصميماً ثلاثي الأبعاد يعكس رؤيتك ويلائم المساحة.",
    delay: 100,
  },
  {
    number: "03",
    title: "مرحلة التسعير",
    desc: "نقدم لك عرض سعر مفصل وواضح بناءً على التصميم المختار.",
    delay: 200,
  },
  {
    number: "04",
    title: "مرحلة التعاقد",
    desc: "نوقع العقد ونحدد كافة التفاصيل والالتزامات الزمنية.",
    delay: 300,
  },
  {
    number: "05",
    title: "مرحلة رفع المقاسات",
    desc: "يقوم فريقنا بزيارة الموقع ورفع المقاسات النهائية بدقة.",
    delay: 400,
  },
  {
    number: "06",
    title: "إرسال الطلب للتصنيع",
    desc: "نرسل الطلب للمصنع لبدء عملية التصنيع حسب المواصفات.",
    delay: 500,
  },
  {
    number: "07",
    title: "مرحلة التصنيع والشحن",
    desc: "يتم تصنيع الأثاث أو المطبخ وشحنه إلى موقعك مع متابعة مستمرة.",
    delay: 600,
  },
  {
    number: "08",
    title: "التوصيل والتركيب واختبار الجودة",
    desc: "نقوم بتركيب الأثاث أو المطبخ واختبار الجودة لضمان رضاك التام.",
    delay: 700,
  },
];

const ProjectStepsSection = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, offset: 60 });
  }, []);

  return (
    <section
      className="project-steps furniture-steps"
      id="steps"
      data-aos="fade-up"
    >
      <div className="container">
        <h2>مراحل العمل</h2>
        <p className="section-desc">
          رحلتك معنا تبدأ من الاستشارة وتنتهي بمطبخ أحلامك في بيتك!
        </p>

        <div className="steps-furniture-list">
          {steps.map((step, index) => (
            <div
              key={index}
              className="step-furniture-card"
              data-aos="fade-up"
              data-aos-delay={step.delay}
            >
              <div className="step-furniture-content">
                <span className="step-furniture-number">{step.number}</span>
                <span className="step-furniture-title">{step.title}</span>
                <div className="step-furniture-desc">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectStepsSection;

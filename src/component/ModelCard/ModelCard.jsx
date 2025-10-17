import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../style.css";

import img_1 from "../../assets/imgs/kitchen_1/Y-ZQS-Y-ZCS-23-03-16-17-31-18.jpg";
import img_2 from "../../assets/imgs/kitchen_1/Y-ZQS-Y-ZCS-23-03-16-19-02-50.jpg";
import img_3 from "../../assets/imgs/kitchen_1/Y-ZQS-Y-ZCS-23-03-16-19-22-11.jpg";
import img_4 from "../../assets/imgs/kitchen_1/Y-ZQS-Y-ZCS-23-03-16-19-50-27.jpg";

const kitchens = [
  {
    id: "kitchen1",
    name: "كلاسيك إيليت",
    desc: "تصميم يجمع بين الفخامة الكلاسيكية والتفاصيل العصرية ليناسب الذوق الرفيع.",
    images: [img_1, img_2, img_3, img_4],
  },
  {
    id: "kitchen2",
    name: "مودرن سبايس",
    desc: "مساحات عملية بتصميم عصري وألوان جريئة تناسب المنازل الحديثة.",
    images: [
      "../../assets/imgs/kitchen_2/Y-ZQS-Y-ZCS-23-03-15-15-26-21.  主图.jpg",
      "../../assets/imgs/kitchen_2/Y-ZQS-Y-ZCS-23-03-15-16-45-56.jpg",
      "../../assets/imgs/kitchen_2/Y-ZQS-Y-ZCS-23-03-15-16-20-00   主图.jpg",
    ],
  },
  {
    id: "kitchen3",
    name: "إيليجانس لايت",
    desc: "مطبخ أنيق بخطوط بسيطة وإضاءة طبيعية تمنحك إحساساً بالراحة والرحابة.",
    images: ["../../assets/imgs/kitchen_3/Y-ZQS-Y-ZCS-23-03-22-16-15-34.jpg"],
  },
];

const KitchenModelsSection = () => {
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 900, easing: "ease", once: true });
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section id="kitchen-models" className="kitchen-models" data-aos="fade-up">
      <div className="container">
        <h2>تصاميمنا المميزة</h2>

        <div className="models-grid">
          {kitchens.map((kitchen) => (
            <div
              key={kitchen.id}
              className="model-card"
              data-aos="zoom-in"
              onClick={() => setActiveModal(kitchen.id)}
            >
              <div className="model-image">
                <img src={kitchen.images[0]} alt={kitchen.name} />
              </div>
              <div className="model-content">
                <h3>{kitchen.name}</h3>
                <p>{kitchen.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeModal && (
        <div
          className="model-modal active"
          onClick={(e) => e.target.classList.contains("model-modal") && setActiveModal(null)}
        >
          <div className="modal-content">
            <button className="close-modal" onClick={() => setActiveModal(null)}>
              &times;
            </button>

            {(() => {
              const model = kitchens.find((k) => k.id === activeModal);
              return (
                <>
                  <div className="modal-header">
                    <h3>{model.name}</h3>
                    <p>{model.desc}</p>
                  </div>

                  <div className="modal-swiper-wrapper">
                    <Swiper
                      modules={[Navigation, Pagination]}
                      navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev",
                      }}
                      pagination={{ clickable: true }}
                      loop
                      speed={800}
                      grabCursor
                      className="kitchen-swiper"
                    >
                      {model.images.map((img, i) => (
                        <SwiperSlide key={i}>
                          <img src={img} alt={`${model.name} ${i + 1}`} />
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    <div className="swiper-button-next"></div>
                    <div className="swiper-button-prev"></div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
};

export default KitchenModelsSection;

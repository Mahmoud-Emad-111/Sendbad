import React from 'react';
import '../style.css';
import main_image from '../../assets/imgs/about-main.avif';
import col_image1 from '../../assets/imgs/about-col-1.avif';
import col_image2 from '../../assets/imgs/about-col-2.avif';
const AboutUsSection = () => {
    return (
        <section className="about-us" id="about" data-aos="fade-up">
            <div className="container about-flex">
                <div className="about-content">
                    <h2>من نحن</h2>
                    <p>السندباد هي الشركة العمانية الرائدة في تصميم وتنفيذ المطابخ والخزائن والأثاث والنوافذ، والوكيل الحصري لعلامة OPPEIN العالمية في سلطنة عُمان. منذ انطلاقتنا، نفخر بأننا ساهمنا في تنفيذ أكثر من 15,000 مشروع في مختلف ولايات السلطنة، واضعين الجودة والاحترافية في صميم كل تفصيلة.</p>
                    <div className="about-features-grid">
                        <div className="about-feature">
                            <i className="fas fa-award"></i>
                            <span>20 سنة خبرة</span>
                        </div>
                        <div className="about-feature">
                            <i className="fas fa-handshake"></i>
                            <span>أكثر من 15,000 مشروع</span>
                        </div>
                        <div className="about-feature">
                            <i className="fas fa-map-marker-alt"></i>
                            <span>4 فروع في السلطنة</span>
                        </div>
                           <div class="about-feature">
                        <i class="fas fa-smile"></i>
                        <span>رضا العملاء 98%</span>
                    </div>
                    </div>
                    {/* <a href="consult.php" className="btn btn-primary">أطلب استشارة</a> */}
                </div>
                <div className="about-imgs">
                    {/* هنا مكان الصور والـ Collage */}
                    <img src={main_image} alt="معرض السندباد الرئيسي" className="about-main-img" data-aos="zoom-in" data-aos-delay="200" />
                    <div className="about-collage">
                        <img src={col_image1} alt="تصميم مطبخ عصري" className="about-collage-img" data-aos="fade-up-right" data-aos-delay="400" />
                        <img src={col_image2} alt="تصميم آخر" className="about-collage-img" data-aos="fade-up-left" data-aos-delay="600" />
                        <img src={col_image1} alt="تصميم آخر" className="about-collage-img" data-aos="fade-up-left" data-aos-delay="600" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUsSection;
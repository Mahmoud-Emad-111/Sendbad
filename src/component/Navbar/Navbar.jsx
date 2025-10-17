import React, { useState, useEffect } from 'react';
// يفترض أن صورة اللوجو (logo.svg) تكون في مجلد assets/imgs
import logo from '../../assets/imgs/logo.svg'; 
import '../style.css';
import { Link } from 'react-router-dom';
import Footer from '../Footer/Footer';
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // دالة لفتح/غلق قائمة الموبايل
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    // useEffect للتحكم في شريط التمرير (Scroll) وإغلاق القائمة عند تغيير حجم الشاشة
    useEffect(() => {
        // منع التمرير في الخلفية لما قائمة الموبايل تكون مفتوحة
        document.body.style.overflow = isOpen ? 'hidden' : '';
        
        const handleResize = () => {
            // إغلاق القائمة لو الشاشة كبرت عن 992px
            if (window.innerWidth > 992 && isOpen) {
                setIsOpen(false);
            }
        };
        
        window.addEventListener('resize', handleResize);
        
        // Cleanup function
        return () => window.removeEventListener('resize', handleResize);
    }, [isOpen]); // هيشتغل كل ما حالة isOpen تتغير

    return (
        <header>
            <nav className="navbar">
                <div className="container nav-flex">
                    <Link to='/' className="logo">
                        {/* هنا هتستبدل المسار باللوجو بتاعك */}
                        <img src={logo} alt="شعار السندباد" className="logo-img" />
                    </Link>
                    
                    {/* زر قائمة الموبايل (Hamburger Button) */}
                    <button 
                        className={`nav-toggle ${isOpen ? 'active' : ''}`} 
                        aria-label="فتح القائمة"
                        onClick={toggleMenu}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    
                    {/* روابط التنقل */}
                    <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
                        <li><a href="#home" className="active" onClick={toggleMenu}>الرئيسية</a></li>
                        <li><a href="#about" onClick={toggleMenu}>من نحن</a></li>
                        <li><a href="#kitchen-models" onClick={toggleMenu}>تصاميمنا</a></li>
                        <li><a href="#steps" onClick={toggleMenu}>كيف نعمل</a></li>
                        <li><a href="#why-us" onClick={toggleMenu}>لماذا نحن</a></li>
                        <li><a href="#contact" onClick={toggleMenu}>تواصل معنا</a></li>
                    </ul>
                    
                    {/* زر الإجراء (Call to Action) */}
                    <div className="nav-actions">
                        <Link to="consult" className="btn btn-primary">أحجز موعدك الأن</Link>
                    </div>
                </div>
            </nav>
            {/* الشاشة السوداء اللي بتظهر تحت القائمة في الموبايل */}
            <div className={`nav-overlay ${isOpen ? 'active' : ''}`} onClick={toggleMenu}></div>
        </header>
    );
};

export default Navbar;
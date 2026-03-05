import React from 'react';
import './Navbar.css';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const Navbar = () => {
    const { language, toggleLanguage } = useLanguage();
    const t = translations[language].nav;

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <a href="/" className="logo">
                    <img src="/logo.jpg" alt="Praetorium Legal Advisors Logo" className="logo-img" />
                    <div className="logo-text">
                        <span className="brand-name">PRAETORIUM</span>
                        <span className="brand-subtitle">LEGAL ADVISORS</span>
                    </div>
                </a>
                <div className="nav-links">
                    <a href="#services">{t.services}</a>
                    <a href="#why-us">{t.whyUs}</a>
                    <a href="#contact" className="btn">{t.bookCall}</a>
                    <button className="lang-toggle" onClick={toggleLanguage}>
                        {language === 'en' ? 'ESP' : 'ENG'}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

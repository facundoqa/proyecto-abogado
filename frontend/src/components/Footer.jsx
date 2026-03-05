import React from 'react';
import './Footer.css';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const Footer = () => {
    const { language } = useLanguage();
    const t = translations[language].footer;
    const whatsappMsg = encodeURIComponent(t.whatsappMsg);

    return (
        <footer id="contact" className="footer">
            <div className="container footer-container">
                <div className="footer-cta">
                    <h2>{t.ctaTitle}</h2>
                    <p>{t.ctaText}</p>
                    <a
                        href={`https://wa.me/5491172267896?text=${whatsappMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-large"
                    >
                        {t.ctaBtn}
                    </a>
                </div>

                <div className="footer-bottom">
                    <div className="footer-logo">
                        <span className="brand-name" style={{ color: 'white' }}>PRAETORIUM</span>
                        <span className="brand-subtitle">LEGAL ADVISORS</span>
                    </div>
                    <div className="footer-links">
                        <p>&copy; {new Date().getFullYear()} Praetorium Legal Advisors. {t.rights}</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

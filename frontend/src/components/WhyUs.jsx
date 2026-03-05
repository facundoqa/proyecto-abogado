import React from 'react';
import './WhyUs.css';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const WhyUs = () => {
    const { language } = useLanguage();
    const t = translations[language].whyUs;

    return (
        <section id="why-us" className="why-us">
            <div className="container">
                <div className="section-header">
                    <h2>{t.title}</h2>
                    <p className="subtitle">{t.subtitle}</p>
                </div>

                <div className="features-grid">
                    <div className="feature-item">
                        <div className="feature-icon">🎓</div>
                        <h4>{t.feat1Title}</h4>
                        <p>{t.feat1Text}</p>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">🌍</div>
                        <h4>{t.feat2Title}</h4>
                        <p>{t.feat2Text}</p>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">🤝</div>
                        <h4>{t.feat3Title}</h4>
                        <p>{t.feat3Text}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;

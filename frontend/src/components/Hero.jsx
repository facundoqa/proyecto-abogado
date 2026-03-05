import React from 'react';
import './Hero.css';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const Hero = () => {
    const { language } = useLanguage();
    const t = translations[language].hero;
    const whatsappMsg = encodeURIComponent(translations[language].footer.whatsappMsg);

    return (
        <section className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1>
                        {t.title1} <span className="highlight">{t.titleHighlight}</span>
                    </h1>
                    <p className="hero-subtitle">
                        {t.subtitle}
                    </p>
                    <p className="hero-tagline">{t.tagline}</p>

                    <div className="hero-cta-group">
                        <a
                            href={`https://wa.me/5491172267896?text=${whatsappMsg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-large"
                        >
                            {t.cta}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

import React from 'react';
import './Services.css';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const Services = () => {
    const { language } = useLanguage();
    const t = translations[language].services;

    return (
        <section id="services" className="services">
            <div className="container">
                <div className="section-header">
                    <h2>{t.title}</h2>
                    <p className="subtitle">{t.subtitle}</p>
                </div>

                <div className="services-container">
                    <div className="service-card">
                        <div className="service-content">
                            <h3>{t.serv1Title}</h3>
                            <p>{t.serv1Text}</p>
                        </div>
                    </div>

                    <div className="service-card">
                        <div className="service-content">
                            <h3>{t.serv2Title}</h3>
                            <p>{t.serv2Text}</p>
                        </div>
                    </div>

                    <div className="service-card">
                        <div className="service-content">
                            <h3>{t.serv3Title}</h3>
                            <p>{t.serv3Text}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;

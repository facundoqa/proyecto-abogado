import React from 'react';
import './ProblemSolution.css';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const ProblemSolution = () => {
    const { language } = useLanguage();
    const t = translations[language].problemSolution;

    return (
        <section className="problem-solution">
            <div className="container ps-container">

                <div className="card pain-card">
                    <div className="card-icon error-icon">×</div>
                    <h3>{t.painTitle}</h3>
                    <p>{t.painText}</p>
                </div>

                <div className="card solution-card">
                    <div className="card-icon success-icon">✓</div>
                    <h3>{t.solutionTitle}</h3>
                    <p>{t.solutionText}</p>
                    <p className="relief-focus">{t.reliefFocus}</p>
                </div>

            </div>
        </section>
    );
};

export default ProblemSolution;

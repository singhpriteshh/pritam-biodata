import { useTranslation } from 'react-i18next';
import profileData from '../data/profileData.json';

export default function Professional() {
  const { professional } = profileData;
  const { t } = useTranslation();

  return (
    <section id="professional" className="section">
      <h2 className="section-title">
        {t('sections.professionalDetails')}{' '}
        <span className="text-accent">{t('sections.detailsAccent')}</span>
      </h2>

      <div className="professional-card">
        <div className="professional-header">
          <div className="professional-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              <rect width="20" height="14" x="2" y="6" rx="2"/>
            </svg>
          </div>
          <div>
            <h3 className="professional-role">{professional.occupation}</h3>
            <p className="professional-company">{professional.company}</p>
          </div>
        </div>

        <p className="professional-description">{t('professional.description')}</p>

        <div className="professional-details">
          <div className="professional-detail-item">
            <span className="professional-detail-icon">🎓</span>
            <div>
              <span className="about-label">{t('professional.education')}</span> <br/>
              <span className="about-value">{professional.education}</span>
            </div>
          </div>
          <div className="professional-detail-item">
            <span className="professional-detail-icon">💰</span>
            <div>
              <span className="about-label">{t('professional.income')}</span> <br/>
              <span className="about-value">{professional.income}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

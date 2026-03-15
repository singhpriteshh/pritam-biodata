import { useTranslation } from 'react-i18next';
import profileData from '../data/profileData.json';

export default function Education() {
  const { education } = profileData;
  const { t } = useTranslation();

  return (
    <section id="education" className="section">
      <h2 className="section-title">
        {t('sections.educationDetails')}{' '}
        <span className="text-accent">{t('sections.detailsAccent')}</span>
      </h2>

      <div className="education-timeline">
        {education.map((item, i) => (
          <div key={i} className="education-card">
            <div className="education-year-badge">{item.year}</div>
            <div className="education-content">
              <h3 className="education-degree">{item.degree}</h3>
              <div className="education-score">
                <span className="education-score-value">{item.score}</span>
                <span className="education-score-type">{item.scoreType}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

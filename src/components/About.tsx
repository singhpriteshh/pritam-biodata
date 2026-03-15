import { useTranslation } from 'react-i18next';
import profileData from '../data/profileData.json';

const detailRows = [
  { labelKey: 'personal.dateOfBirth', key: 'dateOfBirth' },
  { labelKey: 'personal.placeOfBirth', key: 'placeOfBirth' },
  { labelKey: 'personal.rashi', key: 'rashi' },
  { labelKey: 'personal.religion', key: 'religion' },
  { labelKey: 'personal.caste', key: 'caste' },
  { labelKey: 'personal.gotra', key: 'gotra' },
  { labelKey: 'personal.height', key: 'height' },
  { labelKey: 'personal.bloodGroup', key: 'bloodGroup' },
  { labelKey: 'personal.complexion', key: 'complexion' },
  { labelKey: 'personal.languagesKnown', key: 'languagesKnown' },
];

export default function About() {
  const { personal } = profileData;
  const { t } = useTranslation();

  return (
    <section id="about" className="section">
      <h2 className="section-title">
        {t('sections.personalDetails')}{' '}
        <span className="text-accent">{t('sections.detailsAccent')}</span>
      </h2>

      <div className="about-grid">
        {detailRows.map((row) => (
          <div key={row.key} className="about-card">
            <span className="about-label">{t(row.labelKey)}</span>
            <span className="about-value">
              {personal[row.key as keyof typeof personal]}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

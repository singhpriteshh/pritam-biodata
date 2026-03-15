import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import profileData from '../data/profileData.json';

export default function Family() {
  const { family } = profileData;
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<number | null>(null);

  const toggle = (i: number) => {
    setExpanded(expanded === i ? null : i);
  };

  const relationKey = (relation: string) => {
    return `family.${relation.toLowerCase()}`;
  };

  return (
    <section id="family" className="section">
      <h2 className="section-title">
        {t('sections.familyDetails')}{' '}
        <span className="text-accent">{t('sections.detailsAccent')}</span>
      </h2>

      <div className="family-grid">
        {family.members.map((member, i) => (
          <div
            key={i}
            className={`family-card ${expanded === i ? 'family-card-expanded' : ''}`}
            onClick={() => toggle(i)}
          >
            <div className="family-card-header">
              <div className="family-icon">{member.icon}</div>
              <div className="family-info">
                <span className="family-relation">{t(relationKey(member.relation))}</span>
                <span className="family-name">{member.name}</span>
                {member.occupation && (
                  <span className="family-occupation">{member.occupation}</span>
                )}
              </div>
              <div className={`family-expand-icon ${expanded === i ? 'family-expand-icon-open' : ''}`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>

            <div className={`family-card-details ${expanded === i ? 'family-card-details-open' : ''}`}>
              <div className="family-detail-row">
                <span className="family-detail-label">{t('family.qualification')}</span>
                <span className="family-detail-value">{(member as any).qualification || '—'}</span>
              </div>
              <div className="family-detail-row">
                <span className="family-detail-label">{t('family.occupation')}</span>
                <span className="family-detail-value">{member.occupation || '—'}</span>
              </div>
              {(member as any).about && (
                <div className="family-detail-row">
                  <span className="family-detail-label">{t('family.about')}</span>
                  <span className="family-detail-value">{(member as any).about}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

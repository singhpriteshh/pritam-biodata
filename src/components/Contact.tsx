import { useTranslation } from 'react-i18next';
import profileData from '../data/profileData.json';

export default function Contact() {
  const { contact } = profileData;
  const { t } = useTranslation();

  return (
    <section id="contact" className="section">
      <h2 className="section-title">
        {t('sections.contactDetails')}{' '}
        <span className="text-accent">{t('sections.detailsAccent')}</span>
      </h2>

      <div className="contact-wrapper">
        <div className="contact-card">
          <div className="contact-item">
            <div className="contact-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <span className="contact-label">{t('contact.address')}</span>
              <span className="contact-value">{contact.address}</span>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div>
              <span className="contact-label">{t('contact.phone')}</span>
              <span className="contact-value">{contact.phone}</span>
            </div>
          </div>

          {contact.email && (
            <div className="contact-item">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </div>
              <div>
                <span className="contact-label">{t('contact.email')}</span>
                <span className="contact-value">{contact.email}</span>
              </div>
            </div>
          )}
        </div>

        <div className="contact-cta">
          <h3 className="contact-cta-title">{t('contact.letsConnect')}</h3>
          <p className="contact-cta-text">{t('contact.connectText')}</p>
          <a href={`tel:${contact.phone}`} className="contact-cta-btn">
            {t('contact.callNow')}
          </a>
        </div>
      </div>
    </section>
  );
}

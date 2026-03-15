import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import profileData from '../data/profileData.json';
import PhotoGallery from './PhotoGallery';

const socialIcons: Record<string, string> = {
  linkedin: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
  github: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
  instagram: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
  twitter: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>`,
};

export default function Hero() {
  const { hero, personal, professional, social } = profileData;
  const activeSocials = Object.entries(social).filter(([, url]) => url);
  const [showGallery, setShowGallery] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      <section id="home" className="hero-section">
        <div className="hero-layout">
          {/* Profile Card (Left) */}
          <div className="profile-card">
            <div
              className="profile-photo-wrapper profile-photo-clickable"
              onClick={() => setShowGallery(true)}
            >
              <img
                src={personal.photo}
                alt={personal.name}
                className="profile-photo"
              />
              <div className="profile-status-dot" />
              <div className="profile-photo-overlay">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
                  <circle cx="9" cy="9" r="2"/>
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                </svg>
                <span>{t('gallery.viewPhotos')}</span>
              </div>
            </div>

            <h2 className="profile-name">{personal.name}</h2>
            <div className="profile-divider">
              <span className="profile-dot" />
            </div>
            <p className="profile-bio">
              {professional.occupation} at {professional.company}
            </p>

            {activeSocials.length > 0 && (
              <div className="profile-socials">
                {activeSocials.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-social-link"
                    aria-label={platform}
                    dangerouslySetInnerHTML={{ __html: socialIcons[platform] || '' }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Hero Content (Right) */}
          <div className="hero-content">
            <h1 className="hero-title">
              {hero.title}
              <span className="hero-title-accent">{hero.titleAccent}</span>
            </h1>

            <p className="hero-tagline">{t('hero.tagline')}</p>

            <div className="hero-stats">
              {hero.stats.map((stat, i) => (
                <div key={i} className="hero-stat">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">
                    {i === 0 ? t('hero.mechanicalEngineering') : i === 1 ? t('hero.height') : t('hero.bloodGroup')}
                  </span>
                </div>
              ))}
            </div>

            <div className="hero-highlights">
              {hero.highlights.map((h, i) => (
                <div
                  key={i}
                  className={`hero-highlight hero-highlight-${h.color}`}
                >
                  <span className="hero-highlight-title">{h.title}</span>
                  <span className="hero-highlight-subtitle">
                    {i === 1 ? t('hero.annualIncome') : h.subtitle}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {showGallery && (
        <PhotoGallery
          photos={personal.gallery}
          startIndex={0}
          onClose={() => setShowGallery(false)}
        />
      )}
    </>
  );
}

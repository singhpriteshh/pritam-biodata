import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', label: 'English', native: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳' },
];

export default function LanguagePopup() {
  const { i18n } = useTranslation();
  const [visible, setVisible] = useState(() => {
    return !localStorage.getItem('lang_selected');
  });

  if (!visible) return null;

  const selectLang = (code: string) => {
    i18n.changeLanguage(code);
    localStorage.setItem('lang_selected', code);
    setVisible(false);
  };

  return (
    <div className="lang-popup-overlay">
      <div className="lang-popup">
        <div className="lang-popup-icon">🌐</div>
        <h2 className="lang-popup-title">Choose Your Language</h2>
        <p className="lang-popup-subtitle">भाषा चुनें · ભાષા પસંદ કરો</p>
        <div className="lang-popup-options">
          {languages.map((lang) => (
            <button
              key={lang.code}
              className="lang-popup-btn"
              onClick={() => selectLang(lang.code)}
            >
              <span className="lang-popup-flag">{lang.flag}</span>
              <span className="lang-popup-name">{lang.native}</span>
              <span className="lang-popup-eng">{lang.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

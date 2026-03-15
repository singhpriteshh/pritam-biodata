import { useTranslation } from 'react-i18next';
import profileData from '../data/profileData.json';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {profileData.personal.name}. {t('footer.rights')}</p>
    </footer>
  );
}

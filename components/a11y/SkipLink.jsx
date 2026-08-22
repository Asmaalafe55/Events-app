import { useI18n } from '../../context/LanguageContext';
import styles from './SkipLink.module.scss';

const SkipLink = () => {
  const { t } = useI18n();
  return (
    <a className={styles.skip} href="#main-content">
      {t('a11y.skip')}
    </a>
  );
};

export default SkipLink;

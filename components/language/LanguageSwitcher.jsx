import { LANGS, useI18n } from '../../context/LanguageContext';
import styles from './LanguageSwitcher.module.scss';

const LanguageSwitcher = () => {
  const { lang, setLang, t } = useI18n();

  return (
    <div className={styles.switcher} role="group" aria-label={t('nav.language')}>
      {LANGS.map((item) => (
        <button
          key={item.code}
          type="button"
          lang={item.code}
          className={lang === item.code ? styles.active : ''}
          onClick={() => setLang(item.code)}
          aria-pressed={lang === item.code}
        >
          {item.native}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;

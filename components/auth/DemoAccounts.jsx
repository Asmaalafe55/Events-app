import { demoAccounts } from '../../utils/demoAccounts';
import { useI18n } from '../../context/LanguageContext';
import styles from './DemoAccounts.module.scss';

const labels = {
  admin: { en: 'Admin', he: 'מנהל', ar: 'مدير' },
  user: { en: 'Guest', he: 'אורחת', ar: 'ضيفة' },
  user2: { en: 'Guest', he: 'אורח', ar: 'ضيف' },
  organizer: { en: 'Organizer', he: 'מארגנת', ar: 'منظِّمة' },
};

const DemoAccounts = ({ onFill }) => {
  const { t, lang } = useI18n();
  const accounts = demoAccounts();
  if (!accounts.length) return null;

  return (
    <div className={styles.box}>
      <p>{t('auth.demoTitle')}</p>
      <ul>
        {accounts.map((account) => (
          <li key={account.email}>
            <span>
              {labels[account.key]?.[lang] || account.key}: {account.email}
            </span>
            {onFill && (
              <button
                type="button"
                onClick={() => onFill(account.email, account.password)}
              >
                {t('auth.fill')}
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DemoAccounts;

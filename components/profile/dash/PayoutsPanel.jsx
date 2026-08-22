import { useI18n } from '../../../context/LanguageContext';
import styles from './dash.module.scss';

const PayoutsPanel = () => {
  const { t } = useI18n();
  return <p className={styles.lead}>{t('profile.payoutsText')}</p>;
};

export default PayoutsPanel;

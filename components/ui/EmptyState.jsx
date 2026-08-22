import Link from 'next/link';
import styles from './EmptyState.module.scss';
import { useI18n } from '../../context/LanguageContext';

const EmptyState = ({ title, text, href = '/categories', cta }) => {
  const { t } = useI18n();
  return (
    <div className={styles.empty}>
      <h3>{title || t('empty.title')}</h3>
      <p>{text || t('empty.text')}</p>
      <Link href={href} className="primary_button">
        {cta || t('empty.cta')}
      </Link>
    </div>
  );
};

export default EmptyState;

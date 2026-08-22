import { useEffect, useState } from 'react';
import axios from '../../utils/axios';
import { useI18n } from '../../context/LanguageContext';
import styles from './StatsBar.module.scss';

const StatsBar = () => {
  const { t } = useI18n();
  const [stats, setStats] = useState({
    events: 20,
    categories: 5,
    registrations: 20,
    likes: 40,
  });

  useEffect(() => {
    axios
      .get('/stats')
      .then((res) => setStats(res.data))
      .catch(() => {});
  }, []);

  const items = [
    { label: t('home.statsEvents'), value: stats.events },
    { label: t('home.statsCities'), value: stats.categories },
    { label: t('home.statsRegs'), value: stats.registrations },
    { label: t('home.statsSaved'), value: stats.likes },
  ];

  return (
    <section className={styles.bar}>
      <div className={`page-shell ${styles.row}`}>
        {items.map((item) => (
          <div key={item.label}>
            <strong>{item.value}+</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsBar;

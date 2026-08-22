import { useEffect, useState } from 'react';
import axios from '../../../utils/axios';
import { useI18n } from '../../../context/LanguageContext';
import styles from './dash.module.scss';

const AnalyticsPanel = () => {
  const { t } = useI18n();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios
      .get('/analytics')
      .then((res) => setStats(res.data))
      .catch(() => setStats(null));
  }, []);

  if (!stats) return <p>{t('profile.loading')}</p>;

  const cards = [
    { label: t('home.statsEvents'), value: stats.events },
    { label: t('profile.users'), value: stats.users },
    { label: t('profile.organizers'), value: stats.organizers },
    { label: t('home.statsRegs'), value: stats.registrations },
  ];

  return (
    <div>
      <div className={styles.grid}>
        {cards.map((card) => (
          <article className={styles.card} key={card.label}>
            <strong>{card.value}</strong>
            <span>{card.label}</span>
          </article>
        ))}
      </div>
      <h3>{t('profile.topEvents')}</h3>
      <table className={styles.table}>
        <tbody>
          {(stats.topEvents || []).map((event) => (
            <tr key={event.id}>
              <td>{event.title}</td>
              <td>{t('profile.attendeeCount', { n: event.attendees || 0 })}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 style={{ marginTop: '1.2rem' }}>{t('profile.byCity')}</h3>
      <table className={styles.table}>
        <tbody>
          {(stats.byCity || []).map((row) => (
            <tr key={row.city}>
              <td>{row.city}</td>
              <td>{row.events}</td>
              <td>{row.registrations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AnalyticsPanel;

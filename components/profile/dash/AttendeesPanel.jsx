import { useEffect, useState } from 'react';
import axios from '../../../utils/axios';
import { useI18n } from '../../../context/LanguageContext';
import styles from './dash.module.scss';

const AttendeesPanel = ({ event, onBack }) => {
  const { t } = useI18n();
  const [people, setPeople] = useState([]);

  useEffect(() => {
    if (!event?.id) return;
    axios
      .get(`/events/${event.id}/registrants`)
      .then((res) => setPeople(res.data || []))
      .catch(() => setPeople(event.registrants || []));
  }, [event?.id]);

  if (!event) {
    return <p>{t('profile.noRegistrants')}</p>;
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <h3>
          {event.title} — {t('profile.registrants')}
        </h3>
        {onBack && (
          <button type="button" className="ghost_button" onClick={onBack}>
            {t('profile.backProfile')}
          </button>
        )}
      </div>
      {!people.length ? (
        <p>{t('profile.noRegistrants')}</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('auth.firstName')}</th>
              <th>{t('auth.email')}</th>
              <th>{t('profile.changeRole')}</th>
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person._id || person.email}>
                <td>
                  {person.firstName} {person.lastName}
                </td>
                <td>{person.email}</td>
                <td>{person.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AttendeesPanel;

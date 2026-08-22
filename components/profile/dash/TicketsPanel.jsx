import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from '../../../utils/axios';
import { useI18n } from '../../../context/LanguageContext';
import { isPastEvent } from '../../../utils/eventHelpers';
import EventCard from '../../ui/EventCard';
import styles from './dash.module.scss';

const TicketsPanel = ({ data }) => {
  const { t } = useI18n();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (!data?._id) return;
    axios
      .get(`/users/${data._id}/registered-events`)
      .then((res) =>
        setEvents((res.data || []).filter((event) => !isPastEvent(event)))
      )
      .catch(() => setEvents([]));
  }, [data?._id]);

  if (!events.length) {
    return <p>{t('profile.noRegisteredText')}</p>;
  }

  return (
    <div>
      {events.map((event) => (
        <div key={event.id} style={{ marginBottom: '1.2rem' }}>
          <EventCard event={event} />
          <div className={styles.rowActions} style={{ marginTop: '0.5rem' }}>
            <Link className="ghost_button" href={`/ticket/${event.id}?email=${encodeURIComponent(data.email)}`}>
              {t('profile.openTicket')}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketsPanel;

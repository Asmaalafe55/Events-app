import React, { useEffect, useState } from 'react';
import axios from '../../../../utils/axios';
import EventCard from '../../../ui/EventCard';
import EmptyState from '../../../ui/EmptyState';
import { isPastEvent } from '../../../../utils/eventHelpers';
import { useI18n } from '../../../../context/LanguageContext';
import styles from '../ProfileEvents.module.scss';

const RegisteredEvents = ({ data }) => {
  const { t } = useI18n();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!data?._id) return;
    axios
      .get(`/users/${data._id}/registered-events`)
      .then((res) => setEvents((res.data || []).filter((event) => !isPastEvent(event))))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, [data?._id]);

  if (loading) return <p>{t('profile.loadingRegistered')}</p>;
  if (!events.length) {
    return (
      <EmptyState
        title={t('profile.noRegistered')}
        text={t('profile.noRegisteredText')}
        href="/search"
        cta={t('profile.browseEvents')}
      />
    );
  }

  return (
    <div className={styles.grid}>
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
};

export default RegisteredEvents;

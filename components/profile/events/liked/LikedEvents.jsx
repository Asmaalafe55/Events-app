import React, { useEffect, useState } from 'react';
import axios from '../../../../utils/axios';
import EventCard from '../../../ui/EventCard';
import EmptyState from '../../../ui/EmptyState';
import { useI18n } from '../../../../context/LanguageContext';
import styles from '../ProfileEvents.module.scss';

const LikedEvents = ({ data }) => {
  const { t } = useI18n();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!data?._id) return;
    axios
      .get(`/likes/${data._id}`)
      .then((res) => setEvents(res.data || []))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, [data?._id]);

  if (loading) return <p>{t('profile.loadingLiked')}</p>;
  if (!events.length) {
    return (
      <EmptyState
        title={t('profile.noLiked')}
        text={t('profile.noLikedText')}
        href="/search"
        cta={t('profile.findEvents')}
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

export default LikedEvents;

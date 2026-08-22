import React, { useMemo, useState } from 'react';
import EventCard from '../ui/EventCard';
import EmptyState from '../ui/EmptyState';
import styles from './EventsPerCategory.module.scss';
import { useI18n } from '../../context/LanguageContext';

const EventsPerCategory = ({ data = [], city }) => {
  const { t, localize } = useI18n();
  const [sort, setSort] = useState('date');
  const [type, setType] = useState('all');
  const cityName =
    localize(data[0]?.category, 'title') || city || t('cities.title');

  const events = useMemo(() => {
    let list = [...data];
    if (type !== 'all') {
      list = list.filter((event) => event.type === type);
    }
    if (sort === 'popular') {
      list.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else {
      list.sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));
    }
    return list;
  }, [data, sort, type]);

  const types = ['all', ...new Set(data.map((event) => event.type).filter(Boolean))];

  return (
    <section className={styles.events_per_city}>
      <div className="page-shell">
        <p className="section-kicker">{t('cities.guide')}</p>
        <h1>{t('cities.eventsIn', { city: cityName })}</h1>
        <div className={styles.filters}>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            aria-label={t('cities.allTypes')}
          >
            {types.map((item) => (
              <option key={item} value={item}>
                {item === 'all' ? t('cities.allTypes') : item}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label={t('cities.soonest')}
          >
            <option value="date">{t('cities.soonest')}</option>
            <option value="popular">{t('cities.popular')}</option>
          </select>
        </div>
        {events.length ? (
          <div className={styles.grid}>
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <EmptyState title={t('empty.title')} text={t('empty.text')} />
        )}
      </div>
    </section>
  );
};

export default EventsPerCategory;

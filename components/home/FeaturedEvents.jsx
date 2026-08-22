import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from '../../utils/axios';
import EventCard from '../ui/EventCard';
import SkeletonGrid from '../ui/SkeletonGrid';
import { useI18n } from '../../context/LanguageContext';
import styles from './FeaturedEvents.module.scss';

const FeaturedEvents = () => {
  const { t } = useI18n();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('/events', { params: { upcoming: true, sort: 'popular' } })
      .then(async (res) => {
        if (res.data?.length) {
          setEvents(res.data.slice(0, 6));
          return;
        }
        const all = await axios.get('/events', { params: { sort: 'popular' } });
        setEvents((all.data || []).slice(0, 6));
      })
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className={styles.section}>
      <div className="page-shell">
        <div className={styles.heading}>
          <div>
            <p className="section-kicker">{t('home.happening')}</p>
            <h2 className="section-title">{t('home.featured')}</h2>
          </div>
          <Link href="/search">{t('home.seeAll')}</Link>
        </div>
        {loading ? (
          <SkeletonGrid count={3} />
        ) : (
          <div className={styles.grid}>
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedEvents;

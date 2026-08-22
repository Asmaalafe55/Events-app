import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import axios from '../../utils/axios';
import SearchBar from '../../components/ui/SearchBar';
import EventCard from '../../components/ui/EventCard';
import EmptyState from '../../components/ui/EmptyState';
import SkeletonGrid from '../../components/ui/SkeletonGrid';
import { useI18n } from '../../context/LanguageContext';
import styles from '../../components/events/EventsPerCategory.module.scss';

const SearchPage = () => {
  const router = useRouter();
  const { t } = useI18n();
  const query = String(router.query.q || '');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get('/events', { params: query ? { q: query } : {} })
      .then((res) => setEvents(res.data || []))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <section className={styles.events_per_city}>
      <Head>
        <title>{`${t('search.title')} | EventsApp`}</title>
      </Head>
      <div className="page-shell">
        <p className="section-kicker">{t('nav.search')}</p>
        <h1>{query ? t('search.results', { q: query }) : t('search.title')}</h1>
        <SearchBar />
        <div style={{ marginTop: '2rem' }}>
          {loading ? (
            <SkeletonGrid />
          ) : events.length ? (
            <div className={styles.grid}>
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <EmptyState title={t('search.empty')} text={t('search.emptyText')} />
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchPage;

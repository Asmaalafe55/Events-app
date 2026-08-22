import { useEffect, useState } from 'react';
import Head from 'next/head';
import axios from '../../utils/axios';
import EventsMap from '../../components/map/EventsMap';
import { useI18n } from '../../context/LanguageContext';
import styles from '../../components/map/EventsMap.module.scss';

const MapPage = () => {
  const { t, localize } = useI18n();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios
      .get('/events', { params: { upcoming: true } })
      .then((res) => setEvents(res.data || []))
      .catch(() => setEvents([]));
  }, []);

  return (
    <section className={styles.page}>
      <Head>
        <title>{`${t('map.title')} | EventsApp`}</title>
      </Head>
      <div className="page-shell">
        <p className="section-kicker">{t('nav.map')}</p>
        <h1>{t('map.title')}</h1>
        <p className={styles.lead}>{t('map.lead')}</p>
        <EventsMap events={events} localize={localize} openLabel={t('map.open')} />
      </div>
    </section>
  );
};

export default MapPage;

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Trending.module.scss';
import SkeletonGrid from '../ui/SkeletonGrid';
import { useI18n } from '../../context/LanguageContext';

const Trending = ({ data }) => {
  const { t, localize } = useI18n();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready && !data) {
    return (
      <section className={styles.app_top}>
        <div className="page-shell">
          <SkeletonGrid />
        </div>
      </section>
    );
  }

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <section className={styles.app_top}>
      <div className="page-shell">
        <p className="section-kicker">{t('home.destinations')}</p>
        <div className={styles.title}>{t('home.topCities')}</div>
        <div className={styles.list}>
          {data.map((city) => (
            <Link
              key={city._id || city.category}
              className={styles.card}
              href={`/categories/${city.category}`}
            >
              <img
                className={styles.card_img}
                alt={localize(city, 'title')}
                src={city.image}
              />
              <div className={styles.text_title}>{localize(city, 'title')}</div>
              <p className={styles.text_body}>{localize(city, 'description')}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trending;

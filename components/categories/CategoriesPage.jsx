import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import SearchBar from '../ui/SearchBar';
import styles from './CategoriesPage.module.scss';
import { useI18n } from '../../context/LanguageContext';

const CategoriesPage = ({ data = [] }) => {
  const { t, localize } = useI18n();
  const [query, setQuery] = useState('');
  const cities = useMemo(
    () =>
      data.filter((city) =>
        `${localize(city, 'title')} ${localize(city, 'description')} ${city.title} ${city.titleHe} ${city.titleAr}`
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [data, query, localize]
  );

  return (
    <section className={styles.events}>
      <div className="page-shell">
        <p className="section-kicker">{t('cities.kicker')}</p>
        <h1>{t('cities.title')}</h1>
        <p className={styles.lead}>{t('cities.lead')}</p>
        <div className={styles.searchWrap}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('cities.filter')}
            aria-label={t('cities.filter')}
          />
        </div>
        <div className={styles.grid}>
          {cities.map((city) => (
            <Link key={city.category} href={`/categories/${city.category}`}>
              <img alt={localize(city, 'title')} src={city.image} />
              <div>
                <h2>{localize(city, 'title')}</h2>
                <p>{localize(city, 'description')}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className={styles.searchRow}>
          <SearchBar />
        </div>
      </div>
    </section>
  );
};

export default CategoriesPage;

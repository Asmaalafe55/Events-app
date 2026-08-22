import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { FiSearch } from 'react-icons/fi';
import styles from './SearchBar.module.scss';
import { useI18n } from '../../context/LanguageContext';

const SearchBar = () => {
  const router = useRouter();
  const { t } = useI18n();
  const [query, setQuery] = useState(router.query.q || '');

  useEffect(() => {
    setQuery(router.query.q || '');
  }, [router.query.q]);

  const onSubmit = (event) => {
    event.preventDefault();
    const value = String(query || '').trim();
    router.push(value ? `/search?q=${encodeURIComponent(value)}` : '/search');
  };

  return (
    <form className={styles.search} onSubmit={onSubmit} role="search">
      <FiSearch aria-hidden />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('search.placeholder')}
        aria-label={t('search.button')}
      />
      <button type="submit">{t('search.button')}</button>
    </form>
  );
};

export default SearchBar;

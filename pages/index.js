import axios from '../utils/axios';
import Head from 'next/head';
import Trending from '../components/trending/Trending';
import Header from '../components/header/Header';
import Contact from '../components/contact/Contact';
import HowItWorks from '../components/home/HowItWorks';
import FeaturedEvents from '../components/home/FeaturedEvents';
import StatsBar from '../components/home/StatsBar';
import { useEffect, useState } from 'react';
import { useI18n } from '../context/LanguageContext';

export default function Home() {
  const { t } = useI18n();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get('/categories')
      .then((res) => setData(res.data))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  return (
    <>
      <Head>
        <title>{t('meta.title')}</title>
        <meta name="description" content={t('meta.description')} />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <StatsBar />
      <FeaturedEvents />
      <Trending data={data} />
      <HowItWorks />
      <Contact />
    </>
  );
}

import Head from 'next/head';
import styles from './Faq.module.scss';
import { useI18n } from '../../context/LanguageContext';

const FaqPage = () => {
  const { t, dict } = useI18n();
  const faqs = dict?.faq?.items || [];

  return (
    <section className={styles.page}>
      <Head>
        <title>{`${t('faq.title')} | EventsApp`}</title>
      </Head>
      <div className="page-shell">
        <p className="section-kicker">{t('faq.help')}</p>
        <h1>{t('faq.title')}</h1>
        <div className={styles.list}>
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqPage;

import { useI18n } from '../../context/LanguageContext';
import styles from './HowItWorks.module.scss';

const HowItWorks = () => {
  const { t } = useI18n();
  const steps = [
    { number: '01', title: t('home.step1Title'), text: t('home.step1Text') },
    { number: '02', title: t('home.step2Title'), text: t('home.step2Text') },
    { number: '03', title: t('home.step3Title'), text: t('home.step3Text') },
  ];

  return (
    <section className={styles.section}>
      <div className="page-shell">
        <p className="section-kicker">{t('home.how')}</p>
        <h2 className="section-title">{t('home.howTitle')}</h2>
        <div className={styles.grid}>
          {steps.map((step) => (
            <article key={step.number} className={styles.card}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

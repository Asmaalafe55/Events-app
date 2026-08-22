import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { imagesArray } from '../../public/images/images';
import styles from './AboutUs.module.scss';
import { useI18n } from '../../context/LanguageContext';

const AboutUs = () => {
  const { t } = useI18n();
  return (
    <section className={styles.left_right}>
      <div className="page-shell">
        <div className={styles.grid}>
          <div className={styles.about_left_side}>
            <p className="section-kicker">{t('about.kicker')}</p>
            <h1>{t('about.title')}</h1>
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <Link href="/categories" className="primary_button">
              {t('about.cta')}
            </Link>
          </div>
          <div className={styles.about_right_side}>
            <Image src={imagesArray.about} alt={t('about.title')} width={520} height={420} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;

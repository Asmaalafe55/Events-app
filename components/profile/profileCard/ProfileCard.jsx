import React from 'react';
import styles from './ProfileCard.module.scss';
import { useI18n } from '../../../context/LanguageContext';

const ProfileCard = ({ data }) => {
  const { t } = useI18n();
  if (!data) {
    return <p>{t('profile.loading')}</p>;
  }

  const name = `${data.firstName || ''} ${data.lastName || ''}`.trim();

  return (
    <div className={styles.card}>
      <div
        className={styles.avatar}
        style={
          data.avatarUrl
            ? { backgroundImage: `url(${data.avatarUrl})`, backgroundSize: 'cover' }
            : undefined
        }
      >
        {!data.avatarUrl && (data.firstName?.[0] || 'E')}
      </div>
      <div>
        <h2>{name || t('profile.title')}</h2>
        <p>{data.email}</p>
        <p className={styles.bio}>{data.description || t('profile.bio')}</p>
      </div>
    </div>
  );
};

export default ProfileCard;

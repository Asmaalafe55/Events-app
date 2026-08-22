import React from 'react';
import styles from './ProfileCard.module.scss';
import { useI18n } from '../../../context/LanguageContext';
import { getRole } from '../../../utils/roles';

const ProfileCard = ({ data }) => {
  const { t } = useI18n();
  if (!data) {
    return <p>{t('profile.loading')}</p>;
  }

  const name = `${data.firstName || ''} ${data.lastName || ''}`.trim();
  const role = getRole(data);
  const roleLabel =
    role === 'admin'
      ? t('profile.roleAdmin')
      : role === 'organizer'
        ? t('profile.roleOrganizer')
        : t('profile.roleGuest');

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
        <p>{roleLabel}</p>
        <p className={styles.bio}>{data.description || t('profile.bio')}</p>
      </div>
    </div>
  );
};

export default ProfileCard;

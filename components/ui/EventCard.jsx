import Link from 'next/link';
import { FiCalendar, FiMapPin, FiHeart } from 'react-icons/fi';
import styles from './EventCard.module.scss';
import { useI18n } from '../../context/LanguageContext';
import {
  formatEventDate,
  getEventHref,
  isPastEvent,
} from '../../utils/eventHelpers';

const EventCard = ({ event }) => {
  const { t, localize, lang } = useI18n();
  if (!event) return null;
  const past = isPastEvent(event);

  return (
    <Link href={getEventHref(event)} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={event.image} alt={localize(event, 'title')} />
        <span className={styles.price}>{event.price || 'Free'}</span>
        {past && <span className={styles.ended}>{t('event.ended')}</span>}
        {event.wheelchairAccessible && (
          <span className={styles.access}>{t('event.accessible')}</span>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.type}>{event.type || 'event'}</p>
        <h3>{localize(event, 'title')}</h3>
        <p className={styles.meta}>
          <FiCalendar aria-hidden /> {formatEventDate(event.date, lang)}
        </p>
        <p className={styles.meta}>
          <FiMapPin aria-hidden /> {localize(event, 'venue') || event.city}
        </p>
        <div className={styles.footer}>
          <span>{localize(event.category, 'title') || event.city}</span>
          <span className={styles.likes}>
            <FiHeart aria-hidden /> {event.likes || 0}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;

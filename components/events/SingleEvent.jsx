import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { FiCalendar, FiClock, FiHeart, FiMapPin, FiShare2 } from 'react-icons/fi';
import axios from '../../utils/axios';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../context/LanguageContext';
import EventCard from '../ui/EventCard';
import {
  downloadIcs,
  formatEventDate,
  getCountdown,
  isPastEvent,
} from '../../utils/eventHelpers';
import styles from './SingleEvent.module.scss';

const SingleEvent = ({ data }) => {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth() || {};
  const { t, localize, lang } = useI18n();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [likes, setLikes] = useState(data?.likes || 0);
  const [liked, setLiked] = useState(false);
  const [related, setRelated] = useState([]);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (user?.email) setEmail(user.email);
  }, [user]);

  useEffect(() => {
    if (!data?.id) return;
    axios
      .get(`/events/${data.id}/related`)
      .then((res) => setRelated(res.data || []))
      .catch(() => setRelated([]));
  }, [data?.id]);

  useEffect(() => {
    if (!data?.id || !user?._id) return;
    axios
      .get(`/likes/${user._id}/${data.id}`)
      .then((res) => setLiked(Boolean(res.data?.liked)))
      .catch(() => {});
  }, [data?.id, user?._id]);

  useEffect(() => {
    if (!data?.lat || !data?.lng) return;
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${data.lat}&longitude=${data.lng}&current_weather=true`
    )
      .then((res) => res.json())
      .then((json) => setWeather(json.current_weather || null))
      .catch(() => setWeather(null));
  }, [data?.lat, data?.lng]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await axios.post('/addEmail', {
        email,
        eventId: data.id,
        userId: user?._id,
      });
      setMessage(response.data.message);
      router.push(`/ticket/${data.id}?email=${encodeURIComponent(email)}`);
    } catch (err) {
      setError(err.response?.data?.message || t('event.register'));
    }
  };

  const toggleLike = async () => {
    if (!isLoggedIn) {
      router.push('/auth/sign-in');
      return;
    }
    try {
      const response = await axios.post('/like', { eventId: data.id });
      setLiked(response.data.liked);
      setLikes(response.data.likes);
    } catch (err) {
      setError(err.response?.data?.message || '—');
    }
  };

  const shareEvent = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.share) {
        await navigator.share({ title: localize(data, 'title'), url });
      } else {
        await navigator.clipboard.writeText(url);
        setMessage(t('event.copyLink'));
      }
    } catch {
      setMessage('');
    }
  };

  if (!data) return null;
  const past = isPastEvent(data);
  const title = localize(data, 'title');
  const mapSrc = data.lat
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${data.lng - 0.02}%2C${data.lat - 0.02}%2C${data.lng + 0.02}%2C${data.lat + 0.02}&layer=mapnik&marker=${data.lat}%2C${data.lng}`
    : null;
  const wa = `https://wa.me/?text=${encodeURIComponent(`${title} — ${typeof window !== 'undefined' ? window.location.href : ''}`)}`;

  return (
    <div className={styles.single_event_container}>
      <div className="page-shell">
        <div className={styles.single_event}>
          <div>
            <p className="section-kicker">{data.type || 'event'}</p>
            <h1>{title}</h1>
            <p className={styles.countdown}>{getCountdown(data.date, lang)}</p>
            <p>{localize(data, 'description')}</p>
            <p className={data.wheelchairAccessible ? styles.ok : styles.warn}>
              {data.wheelchairAccessible ? t('event.accessible') : t('event.notAccessible')}
            </p>
            <ul className={styles.meta}>
              <li>
                <FiCalendar aria-hidden /> {formatEventDate(data.date, lang)}
              </li>
              <li>
                <FiClock aria-hidden /> {data.time || '—'}
              </li>
              <li>
                <FiMapPin aria-hidden /> {localize(data, 'venue')}, {data.city}
              </li>
            </ul>
            {weather && (
              <p className={styles.weather}>
                {t('event.weather')}: {Math.round(weather.temperature)}°C · {weather.windspeed} km/h
              </p>
            )}
            <div className={styles.actions}>
              <button type="button" className="ghost_button" onClick={toggleLike}>
                <FiHeart /> {liked ? t('event.saved') : t('event.save')} · {likes}
              </button>
              <button type="button" className="ghost_button" onClick={shareEvent}>
                <FiShare2 /> {t('event.share')}
              </button>
              <button
                type="button"
                className="ghost_button"
                onClick={() => downloadIcs(data, title)}
              >
                {t('event.calendar')}
              </button>
              <a className="ghost_button" href={wa} target="_blank" rel="noreferrer">
                {t('event.whatsapp')}
              </a>
            </div>
          </div>
          <img src={data.image} alt={title} />
        </div>

        {mapSrc && (
          <iframe
            title={t('nav.map')}
            className={styles.map}
            src={mapSrc}
            loading="lazy"
          />
        )}

        <div className={styles.single_event_form}>
          <label htmlFor="email">{past ? t('event.ended') : t('event.register')}</label>
          {!past && (
            <form onSubmit={onSubmit}>
              <input
                className={styles.single_event_input}
                type="email"
                id="email"
                placeholder={t('auth.email')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="primary_button">
                {t('event.register')}
              </button>
            </form>
          )}
          {message && <p className={styles.success}>{message}</p>}
          {error && <p className={styles.error}>{error}</p>}
          <p className={styles.organizer}>
            {t('event.organized')} {data.organizer || 'EventsApp'} · {data.price || 'Free'}
          </p>
        </div>

        {related.length > 0 && (
          <div className={styles.related}>
            <h2>{t('event.related')}</h2>
            <div className={styles.relatedGrid}>
              {related.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SingleEvent;

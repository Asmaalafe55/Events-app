import { useEffect, useRef } from 'react';
import { getEventHref } from '../../utils/eventHelpers';
import styles from './EventsMap.module.scss';

const loadLeaflet = () =>
  new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && window.L) {
      resolve(window.L);
      return;
    }
    const existing = document.querySelector('link[data-leaflet]');
    if (!existing) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      css.setAttribute('data-leaflet', 'true');
      document.head.appendChild(css);
    }
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => resolve(window.L);
    script.onerror = reject;
    document.body.appendChild(script);
  });

const EventsMap = ({ events = [], localize, openLabel }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    let cancelled = false;
    loadLeaflet().then((L) => {
      if (cancelled || !mapRef.current) return;
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
      const map = L.map(mapRef.current, { scrollWheelZoom: false }).setView(
        [31.5, 34.85],
        7
      );
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
      }).addTo(map);

      const points = events.filter((event) => event.lat && event.lng);
      points.forEach((event) => {
        const title = localize ? localize(event, 'title') : event.title;
        L.marker([event.lat, event.lng])
          .addTo(map)
          .bindPopup(
            `<strong>${title}</strong><br/>${event.venue || event.city || ''}<br/><a href="${getEventHref(event)}">${openLabel || 'Open'}</a>`
          );
      });
      if (points.length) {
        map.fitBounds(
          points.map((event) => [event.lat, event.lng]),
          { padding: [40, 40], maxZoom: 11 }
        );
      }
      mapInstance.current = map;
    });

    return () => {
      cancelled = true;
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [events, localize, openLabel]);

  return <div ref={mapRef} className={styles.map} dir="ltr" role="application" />;
};

export default EventsMap;

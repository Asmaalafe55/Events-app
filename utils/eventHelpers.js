export const getCategorySlug = (event) =>
  event?.category?.category || event?.category || '';

export const getEventHref = (event) =>
  `/categories/${getCategorySlug(event)}/${event?.id}`;

export const formatEventDate = (value, lang = 'en') => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const locale = lang === 'he' ? 'he-IL' : lang === 'ar' ? 'ar-IL' : 'en-GB';
  return date.toLocaleDateString(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const isPastEvent = (event) => {
  if (!event?.date) return false;
  return new Date(event.date).getTime() < Date.now();
};

export const getCountdown = (value, lang = 'en') => {
  if (!value) return null;
  const diff = new Date(value).getTime() - Date.now();
  if (diff <= 0) {
    return lang === 'he' ? 'האירוע הסתיים' : lang === 'ar' ? 'انتهت الفعالية' : 'This event has ended';
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  if (lang === 'he') {
    return days > 0 ? `${days} ימים` : `${hours} שעות`;
  }
  if (lang === 'ar') {
    return days > 0 ? `${days} يومًا` : `${hours} ساعة`;
  }
  if (days > 0) return `${days} day${days === 1 ? '' : 's'} to go`;
  return `${hours} hour${hours === 1 ? '' : 's'} to go`;
};

export const downloadIcs = (event, title) => {
  const start = event.date ? new Date(event.date) : new Date();
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const stamp = (date) =>
    date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//EventsApp//Israel//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@eventsapp`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${(title || event.title || '').replace(/\n/g, ' ')}`,
    `LOCATION:${(event.venue || event.city || '').replace(/\n/g, ' ')}`,
    `DESCRIPTION:${(event.description || '').replace(/\n/g, ' ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  link.click();
  URL.revokeObjectURL(url);
};

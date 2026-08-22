import React from 'react';
import axios from '../../../utils/axios';
import EventsPerCategory from '../../../components/events/EventsPerCategory';

const EventsCategory = ({ events, city }) => (
  <EventsPerCategory data={events} city={city} />
);

export default EventsCategory;

export async function getServerSideProps(context) {
  const id = context?.params.category;
  try {
    const { data } = await axios.get('/events', { params: { city: id } });
    return {
      props: {
        events: data || [],
        city: id,
      },
    };
  } catch {
    return { props: { events: [], city: id } };
  }
}

import React from 'react';
import axios from '../../../utils/axios';
import SingleEvent from '../../../components/events/SingleEvent';

const Event = ({ data }) => <SingleEvent data={data} />;

export default Event;

export async function getServerSideProps(context) {
  const id = context?.params.event;
  try {
    const { data } = await axios.get(`/events/${id}`);
    if (!data) {
      return { notFound: true };
    }
    return { props: { data } };
  } catch {
    return { notFound: true };
  }
}

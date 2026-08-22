import React from 'react';
import axios from '../../utils/axios';
import CategoriesPage from '../../components/categories/CategoriesPage';

const Categories = ({ data }) => <CategoriesPage data={data} />;

export default Categories;

export async function getServerSideProps() {
  try {
    const res = await axios.get('/categories');
    return { props: { data: res.data || [] } };
  } catch {
    return { props: { data: [] } };
  }
}

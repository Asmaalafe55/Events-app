import React, { useEffect, useState } from 'react';
import axios from '../../utils/axios';
import Profile from '../../components/profile/Profile';

const ProfilePage = () => {
  const [data, setData] = useState(null);

  const fetchUserData = async () => {
    const email = localStorage.getItem('userEmail');
    if (!email) return;
    try {
      const res = await axios.get(`/users/email/${email}`);
      setData(res.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return <Profile data={data} onUserUpdated={setData} />;
};

export default ProfilePage;

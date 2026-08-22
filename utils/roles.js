export const getRole = (user) => {
  if (user?.role === 'admin') return 'admin';
  if (user?.role === 'organizer') return 'organizer';
  return 'user';
};

export const isAdmin = (user) => getRole(user) === 'admin';
export const isOrganizer = (user) => getRole(user) === 'organizer';
export const isGuest = (user) => getRole(user) === 'user';
export const canManageEvents = (user) => isAdmin(user) || isOrganizer(user);

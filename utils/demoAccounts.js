export const demoAccounts = () =>
  [
    {
      key: 'admin',
      email: process.env.NEXT_PUBLIC_DEMO_ADMIN_EMAIL,
      password: process.env.NEXT_PUBLIC_DEMO_ADMIN_PASSWORD,
    },
    {
      key: 'user',
      email: process.env.NEXT_PUBLIC_DEMO_USER_EMAIL,
      password: process.env.NEXT_PUBLIC_DEMO_USER_PASSWORD,
    },
    {
      key: 'user2',
      email: process.env.NEXT_PUBLIC_DEMO_USER2_EMAIL,
      password: process.env.NEXT_PUBLIC_DEMO_USER2_PASSWORD,
    },
    {
      key: 'organizer',
      email: process.env.NEXT_PUBLIC_DEMO_ORGANIZER_EMAIL,
      password: process.env.NEXT_PUBLIC_DEMO_ORGANIZER_PASSWORD,
    },
  ].filter((item) => item.email && item.password);

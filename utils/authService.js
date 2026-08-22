import axios from './axios';

let tokenRenewalTimeout;

const AuthService = {
  checkTokenExpiry: async () => {
    const token = localStorage.getItem('accessToken');

    if (token) {
      try {
        const { exp } = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Math.floor(Date.now() / 1000);

        if (exp - currentTime <= 300) {
          await AuthService.renewToken();
        }
      } catch {
        AuthService.clearSession();
      }
    }
    return Promise.resolve();
  },

  renewToken: async () => {
    try {
      const response = await axios.post('/renew-token');
      if (response.status === 200) {
        localStorage.setItem('accessToken', response.data.access_token);
      }
    } catch (error) {
      AuthService.clearSession();
    }
  },

  clearSession: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
  },

  startTokenCheck: () => {
    tokenRenewalTimeout = setInterval(AuthService.checkTokenExpiry, 60000);
  },

  stopTokenCheck: () => {
    clearInterval(tokenRenewalTimeout);
  },
};

export default AuthService;

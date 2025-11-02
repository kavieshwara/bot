import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

const register = (email: string, password: string) => {
  return axios.post(`${API_URL}/register`, {
    email,
    password,
  });
};

const login = (email: string, password: string) => {
  return axios
    .post(`${API_URL}/login`, {
      email,
      password,
    })
    .then((response) => {
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    });
};

const logout = () => {
  localStorage.removeItem('token');
};

const authService = {
  register,
  login,
  logout,
};

export default authService;

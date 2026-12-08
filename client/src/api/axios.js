import axios from 'axios';

const API = axios.create({
  baseURL: 'https://portserverapi.vercel.app/user',
});

export default API; 
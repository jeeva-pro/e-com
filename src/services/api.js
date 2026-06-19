import axios from 'axios';

export const api = axios.create({
  baseURL: '/mock-api',
  timeout: 8000,
});

export const mockDelay = (data, delay = 250) =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(data), delay);
  });

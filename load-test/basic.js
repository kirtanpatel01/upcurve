import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 1000,
  duration: '30s',
};

export default function () {
  const response = http.get('https://upcurve-xi.vercel.app');

  check(response, {
    'homepage returns 200': (r) => r.status === 200,
  });
}
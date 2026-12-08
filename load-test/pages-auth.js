import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = 'https://upcurve-xi.vercel.app';
const SESSION = __ENV.UPCURVE_SESSION;

export const options = {
  vus: 1,
  duration: '10s',
};

function setupSession() {
  const jar = http.cookieJar();

  jar.set(
    BASE_URL,
    '__Secure-better-auth.session_token',
    SESSION,
    {
      secure: true,
      httpOnly: true,
      path: '/',
    }
  );

  return jar;
}

export default function () {
  if (!SESSION) {
    throw new Error('UPCURVE_SESSION environment variable is missing');
  }

  setupSession();

  const pages = [
    '/dashboard',
    '/todos',
    '/habits',
    '/exercise',
  ];

  for (const page of pages) {
    const response = http.get(`${BASE_URL}${page}`);

    check(response, {
      [`${page} returns 200`]: (r) => r.status === 200,
      [`${page} not redirected to login`]: (r) =>
        !r.url.includes('/auth/login'),
    });
  }
}
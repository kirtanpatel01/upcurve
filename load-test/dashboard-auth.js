import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = 'https://upcurve-xi.vercel.app';

export const options = {
  vus: 1,
  duration: '10s',
};

export default function () {
  const session = __ENV.UPCURVE_SESSION;

  if (!session) {
    throw new Error('UPCURVE_SESSION environment variable is missing');
  }

  const jar = http.cookieJar();

  jar.set(
    BASE_URL,
    '__Secure-better-auth.session_token',
    session,
    {
      secure: true,
      httpOnly: true,
      path: '/',
    }
  );

  const response = http.get(`${BASE_URL}/dashboard`);

  check(response, {
    'dashboard returns 200': (r) => r.status === 200,
    'dashboard is not login redirect': (r) =>
      !r.url.includes('/auth/login'),
  });
}
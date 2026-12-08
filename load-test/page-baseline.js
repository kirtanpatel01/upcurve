import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = 'https://upcurve-xi.vercel.app';
const SESSION = __ENV.UPCURVE_SESSION;

export const options = {
  scenarios: {
    dashboard: {
      executor: 'constant-vus',
      vus: 1,
      duration: '10s',
      exec: 'dashboard',
    },

    todos: {
      executor: 'constant-vus',
      vus: 1,
      duration: '10s',
      exec: 'todos',
      startTime: '12s',
    },

    habits: {
      executor: 'constant-vus',
      vus: 1,
      duration: '10s',
      exec: 'habits',
      startTime: '24s',
    },

    exercise: {
      executor: 'constant-vus',
      vus: 1,
      duration: '10s',
      exec: 'exercise',
      startTime: '36s',
    },
  },
};

function setSession() {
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
}

function testPage(path, name) {
  const response = http.get(`${BASE_URL}${path}`);

  check(response, {
    [`${name} returns 200`]: (r) => r.status === 200,
    [`${name} not redirected to login`]: (r) =>
      !r.url.includes('/auth/login'),
  });
}

export function dashboard() {
  setSession();
  testPage('/dashboard', 'dashboard');
}

export function todos() {
  setSession();
  testPage('/todos', 'todos');
}

export function habits() {
  setSession();
  testPage('/habits', 'habits');
}

export function exercise() {
  setSession();
  testPage('/exercise', 'exercise');
}
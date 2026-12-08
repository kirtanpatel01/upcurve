import http from "k6/http";
import { check } from "k6";

const BASE_URL = "https://upcurve-xi.vercel.app";

export const options = {
  vus: 1,
  duration: "10s",
};

export default function () {
  const response = http.post(
    `${BASE_URL}/todos`,
    JSON.stringify([{ title: "k6 test todo" }]),
    {
      headers: {
        "Content-Type": "text/plain;charset=UTF-8",
        Accept: "text/x-component",
        "Next-Action": "40c538bd3941d4aca5530bd4d478dafb7bddf19a1d",
      },
      cookies: {
        "__Secure-better-auth.session_token": __ENV.UPCURVE_SESSION,
      },
    },
  );

  console.log(`STATUS: ${response.status}`);
  console.log(`BODY: ${response.body}`);

  check(response, {
    "todo action returned 200": (r) => r.status === 200,
  });
}

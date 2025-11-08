import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 15,
  duration: "10m",
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function soakTest() {
  const response = http.get(`${BASE_URL}/api/dogs`);
  check(response, {
    "status is 200": (r) => r.status === 200,
    "response time < 1s": (r) => r.timings.duration < 1000,
  });
  sleep(1);
}

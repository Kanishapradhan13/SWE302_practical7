import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "10s", target: 1 },
    { duration: "10s", target: 100 }, // Adjust 100 to max your laptop can handle
    { duration: "40s", target: 100 },
    { duration: "10s", target: 0 },
  ],
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function spikeLoadTest() {
  const response = http.get(`${BASE_URL}/api/dogs`);
  check(response, {
    "status is 200": (r) => r.status === 200,
    "response time < 1s": (r) => r.timings.duration < 1000,
  });
  sleep(1);
}

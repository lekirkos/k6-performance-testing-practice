import http from 'k6/http';
import { check, sleep, group } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 5 },
    { duration: '20s', target: 5 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'],
    http_req_failed: ['rate<0.01'],
  },
};

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export default function () {
  group('Get posts list', () => {
    const res = http.get(`${BASE_URL}/posts`);

    check(res, {
      'GET /posts status is 200': (r) => r.status === 200,
      'GET /posts returns array': (r) => Array.isArray(r.json()),
      'GET /posts response time < 1000ms': (r) => r.timings.duration < 1000,
    });

    sleep(1);
  });

  group('Get single post', () => {
    const postId = Math.floor(Math.random() * 100) + 1;
    const res = http.get(`${BASE_URL}/posts/${postId}`);

    check(res, {
      'GET /posts/{id} status is 200': (r) => r.status === 200,
      'post id is correct': (r) => r.json().id === postId,
      'post has title': (r) => r.json().title !== undefined,
    });

    sleep(1);
  });

  group('Create post', () => {
    const payload = JSON.stringify({
      title: `k6 test post from VU ${__VU}`,
      body: 'This is a k6 performance testing practice request',
      userId: __VU,
    });

    const params = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const res = http.post(`${BASE_URL}/posts`, payload, params);

    check(res, {
      'POST /posts status is 201': (r) => r.status === 201,
      'created post has id': (r) => r.json().id !== undefined,
      'created post title is correct': (r) => r.json().title.includes('k6 test post'),
    });

    sleep(2);
  });
}
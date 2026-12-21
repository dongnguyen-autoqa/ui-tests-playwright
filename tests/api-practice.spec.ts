import { test, expect } from '@playwright/test';

// Bài luyện API test với Playwright (fixture "request", không mở trình duyệt)
const API = 'https://jsonplaceholder.typicode.com';

test('GET a post returns the expected fields', async ({ request }) => {
  const response = await request.get(`${API}/posts/1`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toMatchObject({ id: 1, userId: 1 });
  expect(typeof body.title).toBe('string');
});

test('POST creates a post and echoes the data', async ({ request }) => {
  const newPost = { title: 'QA practice', body: 'hello', userId: 7 };
  const response = await request.post(`${API}/posts`, { data: newPost });
  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body).toMatchObject(newPost);
  expect(body.id).toBeDefined();
});

test('filter by userId returns only that user', async ({ request }) => {
  const response = await request.get(`${API}/posts`, { params: { userId: 3 } });
  expect(response.ok()).toBeTruthy();
  const posts: { userId: number }[] = await response.json();
  expect(posts.length).toBeGreaterThan(0);
  for (const p of posts) expect(p.userId).toBe(3);
});

test('unknown post returns 404', async ({ request }) => {
  const response = await request.get(`${API}/posts/99999`);
  expect(response.status()).toBe(404);
});

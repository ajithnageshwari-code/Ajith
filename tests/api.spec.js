
const { test, expect } = require('@playwright/test');

test('Verify GET API', async ({ request }) => {

  // Send GET request
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  // Verify status code
  expect(response.status()).toBe(200);

  // Get response body
  const responseBody = await response.json();

  // Verify response data
  expect(responseBody.id).toBe(1);

  console.log(responseBody);
});

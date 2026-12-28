
const { test, expect } = require('@playwright/test');

test('Verify POST API', async ({ request }) => {

    const response = await request.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
            data: {
                title: 'Playwright API Testing',
                body: 'Testing POST API using Playwright',
                userId: 1
            }
        }
    );

    // Verify status code
    expect(response.status()).toBe(201);

    // Get response body
    const responseBody = await response.json();

    // Verify response data
    expect(responseBody.title).toBe('Playwright API Testing');
    expect(responseBody.body).toBe('Testing POST API using Playwright');
    expect(responseBody.userId).toBe(1);

    console.log('POST API response:', responseBody);

});

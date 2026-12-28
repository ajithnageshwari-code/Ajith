
const fs = require('fs');

async function generateTests() {
    try {
        const response = await fetch(
            'http://localhost:11434/api/generate',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'qwen2.5-coder:3b',
                    prompt: `
                    Generate a Playwright test using JavaScript.
                    Requirements:
                    1. Use @playwright/test.
                    2. Create a login test.
                    3. Use test() and expect().
                    4. Add meaningful assertions.
                    5. Return only executable JavaScript code.
                    `,
                    stream: false
                })
            }
        );

        const data = await response.json();

        // Remove Markdown code fences if generated
        const generatedCode = data.response
            .replace(/```javascript|```js|```/g, '')
            .trim();

        // Save generated code
        fs.writeFileSync(
            'tests/ai-login.spec.js',
            generatedCode
        );

        console.log('AI test generated successfully!');
        console.log('File saved: tests/ai-login.spec.js');

    } catch (error) {
        console.error('Error:', error.message);
    }
}

generateTests();


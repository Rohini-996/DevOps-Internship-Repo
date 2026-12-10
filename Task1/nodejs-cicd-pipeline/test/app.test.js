const { test } = require('node:test');
const assert = require('node:assert');

test('Application should return a success message', async () => {
    const server = require('../server');

    await new Promise(resolve => server.listen(0, resolve));

    const port = server.address().port;

    try {
        const response = await fetch(`http://localhost:${port}`);
        const body = await response.text();

        assert.strictEqual(response.status, 200);
        assert.strictEqual(
            body,
            'Hello! My Node.js application is running.'
        );
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});

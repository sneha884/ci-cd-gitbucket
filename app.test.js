const { test } = require('node:test');
const assert = require('node:assert');
const add = require('./app');

test('add two numbers', () => {
    assert.strictEqual(add(2, 3), 5);
});

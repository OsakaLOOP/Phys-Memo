import assert from 'node:assert';
import { test } from 'node:test';
import { deterministicStringify } from './utils.ts';

test('deterministicStringify correctly strings normal objects', () => {
    assert.strictEqual(deterministicStringify({a: 1}), '{"a":1}');
});

test('deterministicStringify sorts keys', () => {
    assert.strictEqual(deterministicStringify({b: 2, a: 1}), '{"a":1,"b":2}');
});

test('deterministicStringify handles undefined by dropping it', () => {
    assert.strictEqual(deterministicStringify({a: undefined, b: 2}), '{"b":2}');
});

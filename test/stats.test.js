import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  count,
  sum,
  mean,
  variance,
  standardDeviation,
  minimum,
  maximum,
  summarize,
} from '../src/stats.js';

test('handles an empty dataset without throwing', () => {
  assert.equal(count([]), 0);
  assert.equal(sum([]), 0);
  assert.equal(mean([]), 0);
  assert.equal(variance([]), 0);
  assert.equal(standardDeviation([]), 0);
  assert.equal(minimum([]), null);
  assert.equal(maximum([]), null);
});

test('computes basic aggregates', () => {
  const values = [2, 4, 6, 8];
  assert.equal(count(values), 4);
  assert.equal(sum(values), 20);
  assert.equal(mean(values), 5);
  assert.equal(minimum(values), 2);
  assert.equal(maximum(values), 8);
});

test('computes population variance and standard deviation', () => {
  const values = [2, 4, 4, 4, 5, 5, 7, 9];
  assert.equal(mean(values), 5);
  assert.equal(variance(values), 4);
  assert.equal(standardDeviation(values), 2);
});

test('standard deviation of a single value is zero', () => {
  assert.equal(standardDeviation([42]), 0);
});

test('summarize returns the full stat shape', () => {
  const values = [1, 2, 3];
  assert.deepEqual(summarize(values), {
    count: 3,
    sum: 6,
    mean: 2,
    variance: 2 / 3,
    sigma: Math.sqrt(2 / 3),
    min: 1,
    max: 3,
  });
});

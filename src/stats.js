/**
 * Pure statistics helpers for nano-sigma.
 *
 * Standard deviation uses the population formula (dividing by N), which is the
 * common choice for a dashboard summarizing the full set of entered values
 * rather than estimating from a sample.
 */

export function count(values) {
  return values.length;
}

export function sum(values) {
  return values.reduce((acc, value) => acc + value, 0);
}

export function mean(values) {
  if (values.length === 0) return 0;
  return sum(values) / values.length;
}

export function variance(values) {
  if (values.length === 0) return 0;
  const mu = mean(values);
  const squaredDiffs = values.reduce((acc, value) => acc + (value - mu) ** 2, 0);
  return squaredDiffs / values.length;
}

export function standardDeviation(values) {
  return Math.sqrt(variance(values));
}

export function minimum(values) {
  if (values.length === 0) return null;
  return Math.min(...values);
}

export function maximum(values) {
  if (values.length === 0) return null;
  return Math.max(...values);
}

/**
 * Compute the full summary used by the API and dashboard in one pass-friendly
 * shape. Returns numbers (or null for min/max on an empty set).
 */
export function summarize(values) {
  return {
    count: count(values),
    sum: sum(values),
    mean: mean(values),
    variance: variance(values),
    sigma: standardDeviation(values),
    min: minimum(values),
    max: maximum(values),
  };
}

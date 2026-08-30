const form = document.getElementById('entry-form');
const input = document.getElementById('value-input');
const errorEl = document.getElementById('error');
const clearBtn = document.getElementById('clear-btn');
const valuesList = document.getElementById('values-list');
const emptyState = document.getElementById('empty-state');

const statEls = {
  sigma: document.getElementById('stat-sigma'),
  count: document.getElementById('stat-count'),
  sum: document.getElementById('stat-sum'),
  mean: document.getElementById('stat-mean'),
  min: document.getElementById('stat-min'),
  max: document.getElementById('stat-max'),
};

function formatNumber(value) {
  if (value === null || value === undefined) return '–';
  if (Number.isInteger(value)) return String(value);
  return Number(value.toFixed(4)).toString();
}

function render({ values, stats }) {
  statEls.sigma.textContent = formatNumber(stats.sigma);
  statEls.count.textContent = formatNumber(stats.count);
  statEls.sum.textContent = formatNumber(stats.sum);
  statEls.mean.textContent = formatNumber(stats.mean);
  statEls.min.textContent = formatNumber(stats.min);
  statEls.max.textContent = formatNumber(stats.max);

  valuesList.innerHTML = '';
  for (const value of values) {
    const li = document.createElement('li');
    li.textContent = formatNumber(value);
    valuesList.appendChild(li);
  }
  emptyState.hidden = values.length > 0;
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function clearError() {
  errorEl.hidden = true;
}

async function loadStats() {
  const res = await fetch('/api/stats');
  render(await res.json());
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearError();
  const value = input.value.trim();
  if (value === '') {
    showError('Please enter a number.');
    return;
  }
  const res = await fetch('/api/values', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ value }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    showError(data.error || 'Could not add value.');
    return;
  }
  render(await res.json());
  input.value = '';
  input.focus();
});

clearBtn.addEventListener('click', async () => {
  const res = await fetch('/api/values', { method: 'DELETE' });
  render(await res.json());
  input.focus();
});

loadStats().catch(() => showError('Could not load statistics.'));

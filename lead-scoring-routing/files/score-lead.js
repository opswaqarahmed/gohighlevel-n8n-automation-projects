// Paste your GHL custom field IDs for the first three. City uses GHL's built-in field.
const F = {
  projectType: 'YOUR_PROJECT_TYPE_FIELD_ID',
  budget: 'YOUR_BUDGET_FIELD_ID',
  timeline: 'YOUR_TIMELINE_FIELD_ID',
};

// Stop here if an ID is missing, so no lead gets a wrong score
if (Object.values(F).some(id => id.startsWith('PASTE_'))) {
  throw new Error('Paste the GHL custom field IDs into Score Lead first.');
}

const c = $json;

const get = (id) =>
  (c.customFields || []).find(f => f.id === id)?.value || '';

let score = 0;

// Budget scoring
const budget = get(F.budget);

if (['Over $50k', '$25k - $50k'].includes(budget)) {
  score += 40;
} else if (budget === '$10k - $25k') {
  score += 20;
}

// Project type scoring
const project = get(F.projectType);

if (['Kitchen', 'Bathroom', 'Full Home'].includes(project)) {
  score += 20;
} else if (project) {
  score += 10;
}

// Timeline scoring
const timeline = get(F.timeline);

if (timeline === 'As soon as possible') {
  score += 30;
} else if (timeline === '1 - 3 months') {
  score += 15;
}

// City scoring (service area)
const city = (c.city || '').trim().toLowerCase();

if (['islamabad', 'rawalpindi'].includes(city)) {
  score += 10;
}

// Determine lead tier
const tier = score >= 70
  ? 'hot-lead'
  : score >= 40
    ? 'warm-lead'
    : 'nurture-lead';

return {
  json: {
    contactId: c.id,
    name: c.firstName,
    score,
    tier
  }
};

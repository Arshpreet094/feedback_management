// Feature flag configuration
export const featureFlags = {
  driverFeedback: true,
  tripFeedback: true,
  appFeedback: false,
  marshalFeedback: true,
};

// Feedback entity configurations
export const feedbackEntities = {
  driverFeedback: {
    key: 'driver',
    title: 'Rate Your Driver',
    icon: '🚗',
    tags: ['Very Polite', 'Rash Driving', 'Safe Driver', 'Good Navigation', 'Friendly', 'Unprofessional', 'Smooth Ride', 'Late Arrival'],
  },
  tripFeedback: {
    key: 'trip',
    title: 'Rate Your Trip',
    icon: '🛣️',
    tags: ['On Time', 'Delayed', 'Comfortable', 'Uncomfortable', 'Clean Vehicle', 'Accurate Route', 'Wrong Route', 'AC Issues'],
  },
  appFeedback: {
    key: 'app',
    title: 'Rate the App',
    icon: '📱',
    tags: ['Easy to Use', 'Fast', 'Buggy', 'Great UX', 'Slow Loading', 'Reliable', 'Crashes Often', 'Intuitive'],
  },
  marshalFeedback: {
    key: 'marshal',
    title: 'Rate Your Marshal',
    icon: '🛡️',
    tags: ['Helpful', 'Professional', 'Safety Conscious', 'Unfriendly', 'Attentive', 'Responsive', 'Negligent', 'Courteous'],
  },
};

// Generate random drivers
const driverNames = [
  'Rajesh Kumar', 'Amit Singh', 'Suresh Patel', 'Vikram Sharma', 'Manoj Gupta',
  'Ravi Verma', 'Deepak Yadav', 'Arun Joshi', 'Sanjay Mishra', 'Prakash Nair',
  'Kiran Reddy', 'Rahul Chauhan', 'Vijay Thakur', 'Nitin Pandey', 'Anand Bhatia',
  'Harsh Trivedi', 'Gaurav Saxena', 'Rohit Mehra', 'Sunil Kapoor', 'Ashok Rathore',
];

const sentiments = ['Positive', 'Neutral', 'Negative'];
const feedbackTexts = {
  Positive: [
    'Excellent driver! Very polite and professional.',
    'Smooth ride, reached on time. Highly recommend!',
    'Great experience, very safe driver.',
    'Very courteous and helpful throughout the trip.',
    'Best ride experience so far. Thank you!',
  ],
  Neutral: [
    'Ride was okay, nothing special.',
    'Average experience, could be better.',
    'Driver was fine, but route was longer than expected.',
    'Decent ride, AC could have been cooler.',
    'Trip was alright, arrived a bit late though.',
  ],
  Negative: [
    'Rash driving, felt unsafe throughout.',
    'Driver was rude and unprofessional.',
    'Took wrong route, wasted 30 minutes.',
    'Vehicle was dirty and uncomfortable.',
    'Very late pickup, poor experience overall.',
  ],
};

const feedbackTagOptions = ['Very Polite', 'Rash Driving', 'Safe Driver', 'Good Navigation', 'On Time', 'Delayed', 'Comfortable', 'Clean Vehicle', 'Helpful', 'Professional'];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function randomInt(min, max) {
  return Math.floor(randomBetween(min, max + 1));
}

function randomDate(daysBack) {
  const now = new Date();
  const past = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);
  return new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()));
}

// Generate drivers
export const drivers = driverNames.map((name, i) => {
  const avgScore = parseFloat(randomBetween(1.5, 5.0).toFixed(1));
  const totalTrips = randomInt(50, 500);
  const lastWeekScore = parseFloat((avgScore + randomBetween(-0.8, 0.8)).toFixed(1));
  const trend = avgScore >= lastWeekScore ? 'up' : 'down';
  const trendDiff = parseFloat(Math.abs(avgScore - lastWeekScore).toFixed(1));

  return {
    id: `DRV-${String(i + 1).padStart(3, '0')}`,
    name,
    totalTrips,
    avgScore: Math.min(5.0, Math.max(1.0, avgScore)),
    lastWeekScore: Math.min(5.0, Math.max(1.0, lastWeekScore)),
    trend,
    trendDiff,
    flagged: avgScore < 2.5,
    joinedDate: randomDate(365).toISOString(),
    phone: `+91 ${randomInt(70000, 99999)} ${randomInt(10000, 99999)}`,
    vehicleNo: `KA ${randomInt(1, 70)} ${String.fromCharCode(65 + randomInt(0, 25))}${String.fromCharCode(65 + randomInt(0, 25))} ${randomInt(1000, 9999)}`,
  };
});

// Generate feedback entries
export const feedbackEntries = [];
for (let i = 0; i < 200; i++) {
  const driver = drivers[randomInt(0, drivers.length - 1)];
  const sentiment = sentiments[randomInt(0, 2)];
  const score = sentiment === 'Positive' ? randomInt(4, 5) : sentiment === 'Neutral' ? randomInt(3, 3) : randomInt(1, 2);
  const texts = feedbackTexts[sentiment];
  const entityTypes = ['driver', 'trip', 'marshal'];
  const entityType = entityTypes[randomInt(0, entityTypes.length - 1)];
  const tags = [];
  const numTags = randomInt(1, 3);
  for (let t = 0; t < numTags; t++) {
    const tag = feedbackTagOptions[randomInt(0, feedbackTagOptions.length - 1)];
    if (!tags.includes(tag)) tags.push(tag);
  }

  feedbackEntries.push({
    id: `FB-${String(i + 1).padStart(4, '0')}`,
    driverId: driver.id,
    driverName: driver.name,
    entityType,
    sentiment,
    score,
    text: texts[randomInt(0, texts.length - 1)],
    tags,
    timestamp: randomDate(30).toISOString(),
  });
}

// Sort by date descending
feedbackEntries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

// Generate 30-day trend data for each driver
export const driverTrends = {};
drivers.forEach((driver) => {
  const trend = [];
  for (let d = 29; d >= 0; d--) {
    const date = new Date();
    date.setDate(date.getDate() - d);
    trend.push({
      date: date.toISOString().split('T')[0],
      score: parseFloat(randomBetween(Math.max(1, driver.avgScore - 1), Math.min(5, driver.avgScore + 1)).toFixed(1)),
    });
  }
  driverTrends[driver.id] = trend;
});

// Generate tag breakdown for each driver
export const driverTagBreakdown = {};
drivers.forEach((driver) => {
  const driverFeedbacks = feedbackEntries.filter((fb) => fb.driverId === driver.id);
  const tagCounts = {};
  driverFeedbacks.forEach((fb) => {
    fb.tags.forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  driverTagBreakdown[driver.id] = Object.entries(tagCounts).map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count);
});

// Summary stats
export function getSummaryStats(range = 30) {
  const now = new Date();
  const cutoff = new Date(now.getTime() - range * 24 * 60 * 60 * 1000);
  const filtered = feedbackEntries.filter((fb) => new Date(fb.timestamp) >= cutoff);

  const total = filtered.length;
  const positive = filtered.filter((fb) => fb.sentiment === 'Positive').length;
  const neutral = filtered.filter((fb) => fb.sentiment === 'Neutral').length;
  const negative = filtered.filter((fb) => fb.sentiment === 'Negative').length;
  const avgScore = total > 0 ? parseFloat((filtered.reduce((sum, fb) => sum + fb.score, 0) / total).toFixed(1)) : 0;
  const flaggedDrivers = drivers.filter((d) => d.flagged).length;

  return { total, positive, neutral, negative, avgScore, flaggedDrivers };
}

// Alerts
export const alerts = drivers
  .filter((d) => d.flagged)
  .map((d, i) => ({
    id: `ALERT-${i + 1}`,
    driverId: d.id,
    driverName: d.name,
    score: d.avgScore,
    message: `${d.name}'s average score dropped to ${d.avgScore}`,
    timestamp: randomDate(7).toISOString(),
    read: i > 1,
  }))
  .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  castCourtVote,
  computeGrowthSummary,
  computeUpdatedRating,
  countUnreadNotifications,
  filterPostsByTab,
  formatCountdown,
  generateStyleRecommendations,
  normalizeUsername,
  parseHashtags,
  sortHashtagsByMetric,
  validateCreatePostForm,
  validateProfileSetupForm,
  validateSignInForm,
} from './fashionLogic';
import {
  EXPLORE_DAILY_GROWTH,
  HASHTAG_TREND_METRICS,
  INITIAL_BATTLES,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  STYLE_RECOMMENDATIONS_CATALOG,
} from '../data/mockData';

test('filterPostsByTab filters Streetwear and Following correctly', () => {
  const streetwearPosts = filterPostsByTab(INITIAL_POSTS, 'Streetwear', []);
  assert.ok(streetwearPosts.length > 0);
  assert.ok(streetwearPosts.every((p) => p.category === 'Streetwear'));

  const followingPosts = filterPostsByTab(INITIAL_POSTS, 'Following', ['c2', 'c4']);
  assert.ok(followingPosts.every((p) => p.creatorId === 'c2' || p.creatorId === 'c4'));
});

test('filterPostsByTab filters by search query across hashtags and locations', () => {
  const results = filterPostsByTab(INITIAL_POSTS, 'For You', [], 'unilag');
  assert.equal(results.length, 1);
  assert.equal(results[0].username, 'kiki.alte');
});

test('computeUpdatedRating handles initial and updated ratings', () => {
  const first = computeUpdatedRating(4.0, 4, 5);
  assert.equal(first.ratingCount, 5);
  assert.equal(first.rating, 4.2);

  const changed = computeUpdatedRating(4.2, 5, 2, 5);
  assert.equal(changed.ratingCount, 5);
  assert.equal(changed.rating, 3.6);
});

test('validateCreatePostForm enforces required fields and rejects empty input', () => {
  const invalid = validateCreatePostForm({
    imageUrl: '',
    caption: 'hi',
    category: '',
    location: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.imageUrl);
  assert.ok(invalid.errors.caption);
  assert.ok(invalid.errors.category);
  assert.ok(invalid.errors.location);

  const valid = validateCreatePostForm({
    imageUrl: '/src/assets/images/sample.jpg',
    caption: 'Tailored Lagos street denim fit',
    category: 'Streetwear',
    location: 'Ikoyi, Lagos',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('parseHashtags normalizes and deduplicates tags', () => {
  assert.deepEqual(parseHashtags('LagosDrip, #LagosDrip ankaracouture'), [
    '#LagosDrip',
    '#ankaracouture',
  ]);
});

test('castCourtVote increments vote and blocks double voting in same battle', () => {
  const battle = INITIAL_BATTLES[0];
  const firstVote = castCourtVote(battle, 'A', {});
  assert.equal(firstVote.accepted, true);
  assert.equal(firstVote.updatedBattle.contenderA.votes, battle.contenderA.votes + 1);

  const secondVote = castCourtVote(firstVote.updatedBattle, 'B', { [battle.id]: 'A' });
  assert.equal(secondVote.accepted, false);
  assert.equal(secondVote.updatedBattle.contenderB.votes, battle.contenderB.votes);
});

test('generateStyleRecommendations prioritizes matching style and Naira budget', () => {
  const recs = generateStyleRecommendations(
    {
      inspiration: 'UNILAG',
      occasion: 'Campus',
      clothingStyle: 'Campus Drip',
      colorPreference: 'Charcoal',
      budgetRange: '₦35,000 – ₦90,000',
    },
    STYLE_RECOMMENDATIONS_CATALOG
  );
  assert.equal(recs.length, 3);
  assert.equal(recs[0].clothingStyle, 'Campus Drip');
});

test('countUnreadNotifications and formatCountdown return accurate values', () => {
  assert.equal(countUnreadNotifications(INITIAL_NOTIFICATIONS), 3);
  assert.equal(formatCountdown(3661), '01:01:01');
});

test('computeGrowthSummary and sortHashtagsByMetric return accurate 30-day analytics', () => {
  const summary = computeGrowthSummary(EXPLORE_DAILY_GROWTH, 'outfitPosts');
  assert.ok(summary.total > 0);
  assert.equal(summary.peakPoint.dayIndex, 30);
  assert.ok(summary.growthPercent > 0);

  const byGrowth = sortHashtagsByMetric(HASHTAG_TREND_METRICS, 'growth');
  assert.equal(byGrowth[0].hashtag, '#UnilagAlte');

  const byVolume = sortHashtagsByMetric(HASHTAG_TREND_METRICS, 'volume');
  assert.equal(byVolume[0].hashtag, '#LagosStreetwear');
});

test('validateSignInForm and validateProfileSetupForm validate inputs cleanly', () => {
  assert.equal(normalizeUsername('@Tobi.Lagos!'), 'tobi.lagos');

  const badSignIn = validateSignInForm({ identifier: 'ab', passphrase: '123' });
  assert.equal(badSignIn.valid, false);
  assert.ok(badSignIn.errors.identifier);
  assert.ok(badSignIn.errors.passphrase);

  const goodSignIn = validateSignInForm({
    identifier: '@tobi.lagos',
    passphrase: 'password123',
  });
  assert.equal(goodSignIn.valid, true);

  const badSetup = validateProfileSetupForm({
    displayName: 'A',
    username: '!',
    location: '',
    category: '',
    bio: 'short',
  });
  assert.equal(badSetup.valid, false);
  assert.ok(badSetup.errors.displayName);
  assert.ok(badSetup.errors.username);
  assert.ok(badSetup.errors.location);
  assert.ok(badSetup.errors.category);
  assert.ok(badSetup.errors.bio);
});


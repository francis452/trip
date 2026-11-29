import test from 'node:test';
import assert from 'node:assert/strict';
import raw from '../content/generated/attractions.json';
import type { Attraction } from '../types/attraction';
import { EMPTY_FILTERS, filterAttractions, matchKeyword, sortAttractions } from './filters';

// Test the same reduced data shape passed to the browser, not full content:
// full objects previously hid a crash caused by missing checkpoints.
const summaries = (raw as Attraction[]).map((a) => ({
  slug: a.slug, name: a.name, shortName: a.shortName, tagline: a.tagline,
  region: a.region, type: a.type, highlights: a.highlights, stats: a.stats,
  order: a.order, bestTime: { monthly: a.bestTime.monthly },
  checkpoints: a.checkpoints.map(({ name }) => ({ name })),
}));

test('browser summaries support name and checkpoint searches without throwing', () => {
  const mountain = summaries.find((a) => a.slug === 'huangshan')!;
  assert(matchKeyword(mountain, '黄'));
  assert(matchKeyword(mountain, '光明顶'));
  assert(!matchKeyword(mountain, '不存在的景点'));
});

test('type and province filters combine across filter groups', () => {
  const result = filterAttractions(summaries, {
    ...EMPTY_FILTERS, types: ['historical'], provinces: ['陕西'],
  });
  assert.deepEqual(result.map((a) => a.slug), ['terracotta-army']);
});

test('sorting keeps all reduced cards and orders days ascending', () => {
  const result = sortAttractions(summaries, 'days');
  assert.equal(result.length, 10);
  assert(result.every((a, index) => !index || result[index - 1].stats.suggestedDays <= a.stats.suggestedDays));
});

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { isPublicVideoUrl, selectPublishedVideos, publishedVideos, featuredBookVote, featuredReadingUpdate, recentVideos } from '../src/data/videos.mjs';

const fixture = (state, verified, url = 'https://youtube.com/shorts/abcdefghijk') => ({
  id: 'test-fixture', title: 'Test only', topic: 'Test', description: '',
  publications: [{ platform: 'YouTube', url, state, verified }],
});

test('a scheduled URL or unverified publication cannot enter the video shelf', () => {
  assert.deepEqual(selectPublishedVideos([fixture('prepared', true), fixture('scheduled', true), fixture('published', false)]), []);
  assert.equal(selectPublishedVideos([fixture('published', true)]).length, 1);
});

test('public-video destinations reject profiles, credentials, tracking and unexpected hosts', () => {
  for (const url of [
    'http://youtube.com/shorts/abcdefghijk', 'https://youtube.com.evil.test/shorts/abcdefghijk',
    'https://user:pass@youtube.com/shorts/abcdefghijk', 'https://youtube.com/shorts/abcdefghijk?tracking=1',
    'https://www.facebook.com/profile.php?id=61596047859545', 'https://www.tiktok.com/@someoneelse/video/123',
  ]) assert.equal(isPublicVideoUrl(url), false, url);
});

test('a video retains only independently verified published platform destinations', () => {
  const video = fixture('published', true);
  video.publications.push({ platform: 'Facebook', url: 'https://www.facebook.com/reel/123456', state: 'prepared', verified: false });
  assert.equal(selectPublishedVideos([video])[0].publications.length, 1);
});

test('the approved book vote uses its confirmed public reel and all four public platforms', () => {
  assert.ok(featuredBookVote);
  assert.equal(featuredBookVote.publications[0].url, 'https://www.facebook.com/reel/1177645378281616');
  assert.deepEqual(featuredBookVote.publications.map(item => item.platform).sort(), ['Facebook', 'Instagram', 'TikTok', 'YouTube']);
  assert.equal(publishedVideos.length, 5);
});

test('the Reading Shelf features the confirmed Way of Kings short without duplicating it in Recent Videos', () => {
  assert.ok(featuredReadingUpdate);
  assert.equal(featuredReadingUpdate.publications[0].url, 'https://www.youtube.com/shorts/wye6T4tjHm0');
  assert.ok(!recentVideos.some(video => video.id === featuredReadingUpdate.id));
});

test('the featured cover is the approved local Page 295 artwork', () => {
  const cover = readFileSync(new URL('../src/assets/way-of-kings-page-295-cover.png', import.meta.url));
  assert.equal(createHash('sha256').update(cover).digest('hex'), 'e18de5f260be8fc78a8f70ee6fe1bdbeade3bf16fae41939836eeb7aabaa2fb8');
  assert.equal(cover.readUInt32BE(16), 1080);
  assert.equal(cover.readUInt32BE(20), 1920);
});

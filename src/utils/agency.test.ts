import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_STUDIES } from '../data/agencyData';
import {
  buildWhatsAppUrl,
  filterCaseStudies,
  formatAedAmount,
  isValidWhatsAppNumber,
  validateInquiryForm,
} from './agency';

test('filterCaseStudies returns all items for All category', () => {
  const result = filterCaseStudies(CASE_STUDIES, 'All');
  assert.equal(result.length, 3);
});

test('filterCaseStudies narrows to exact category match', () => {
  const web = filterCaseStudies(CASE_STUDIES, 'Web Design');
  assert.equal(web.length, 1);
  assert.equal(web[0].id, 'dubai-marina-funnel');

  const reels = filterCaseStudies(CASE_STUDIES, 'Video Reels');
  assert.equal(reels.length, 1);
  assert.equal(reels[0].id, 'ecommerce-viral-reels');

  const ads = filterCaseStudies(CASE_STUDIES, 'Ad Campaigns');
  assert.equal(ads.length, 1);
  assert.equal(ads[0].id, 'aesthetic-dental-campaign');
});

test('isValidWhatsAppNumber accepts UAE and international formats and rejects invalid input', () => {
  assert.equal(isValidWhatsAppNumber('+971 50 842 1930'), true);
  assert.equal(isValidWhatsAppNumber('0501234567'), true);
  assert.equal(isValidWhatsAppNumber('+44 7700 900077'), true);
  assert.equal(isValidWhatsAppNumber(''), false);
  assert.equal(isValidWhatsAppNumber('12345'), false);
  assert.equal(isValidWhatsAppNumber('abc-12345678'), false);
});

test('validateInquiryForm flags missing or invalid required fields', () => {
  const errors = validateInquiryForm({
    name: 'A',
    businessName: '',
    whatsapp: 'not-a-phone',
    service: '',
  });

  assert.ok(errors.name);
  assert.ok(errors.businessName);
  assert.ok(errors.whatsapp);
  assert.ok(errors.service);
});

test('validateInquiryForm returns no errors for valid submission', () => {
  const errors = validateInquiryForm({
    name: 'Tariq Al Mansoori',
    businessName: 'Marina Crest Properties',
    whatsapp: '+971 50 842 1930',
    service: 'Scale Partner (2,500 AED / Month)',
  });

  assert.deepEqual(errors, {});
});

test('buildWhatsAppUrl encodes recipient and structured message safely', () => {
  const url = buildWhatsAppUrl('+971 50 842 1930', {
    name: 'Nadia Haddad',
    businessName: 'Aura Dental',
    service: 'Starter Growth Pack (1,200 AED / One-Time)',
  });

  assert.ok(url.startsWith('https://wa.me/971508421930?text='));
  assert.ok(url.includes(encodeURIComponent('Nadia Haddad')));
  assert.ok(url.includes(encodeURIComponent('Aura Dental')));
  assert.ok(url.includes(encodeURIComponent('Starter Growth Pack')));
});

test('formatAedAmount formats numbers with AED suffix', () => {
  assert.equal(formatAedAmount(1200), '1,200 AED');
  assert.equal(formatAedAmount(2500), '2,500 AED');
});

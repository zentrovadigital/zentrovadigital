import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAureliaRoi,
  getBudgetTierForPrice,
  parseRouteFromHash,
  routeToHash,
  validateAureliaLead,
  validateLumiereBooking,
} from './caseStudies';

test('parseRouteFromHash and routeToHash map routes accurately', () => {
  assert.equal(parseRouteFromHash(''), 'zentrova');
  assert.equal(parseRouteFromHash('#/'), 'zentrova');
  assert.equal(
    parseRouteFromHash('#/case-study/aurelia-residences'),
    'aurelia-residences'
  );
  assert.equal(
    parseRouteFromHash('#/case-study/lumiere-dental'),
    'lumiere-dental'
  );
  assert.equal(routeToHash('aurelia-residences'), '#/case-study/aurelia-residences');
  assert.equal(routeToHash('lumiere-dental'), '#/case-study/lumiere-dental');
  assert.equal(routeToHash('zentrova'), '#/');
});

test('calculateAureliaRoi computes 20% down payment, 1% monthly, and 8.5% annual rental income', () => {
  const roi = calculateAureliaRoi(3_000_000);
  assert.equal(roi.propertyPrice, 3_000_000);
  assert.equal(roi.downPayment, 600_000);
  assert.equal(roi.monthlyInstallment, 30_000);
  assert.equal(roi.annualRentalIncome, 255_000);
  assert.equal(roi.monthlyRentalIncome, 21_250);
  assert.equal(roi.budgetTier, '2.5M – 3.5M AED');
});

test('calculateAureliaRoi clamps values between 1.8M and 5M AED', () => {
  assert.equal(calculateAureliaRoi(900_000).propertyPrice, 1_800_000);
  assert.equal(calculateAureliaRoi(8_000_000).propertyPrice, 5_000_000);
});

test('getBudgetTierForPrice returns expected range buckets', () => {
  assert.equal(getBudgetTierForPrice(1_850_000), '1.85M – 2.5M AED');
  assert.equal(getBudgetTierForPrice(2_900_000), '2.5M – 3.5M AED');
  assert.equal(getBudgetTierForPrice(4_200_000), '3.5M – 5M+ AED');
});

test('validateAureliaLead flags missing fields and accepts valid UAE input', () => {
  const invalid = validateAureliaLead({
    name: '',
    whatsapp: '12',
    budget: '',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.whatsapp);
  assert.ok(invalid.budget);

  const valid = validateAureliaLead({
    name: 'Omar Al Hashimi',
    whatsapp: '50 842 1930',
    budget: '1.85M – 2.5M AED',
  });
  assert.deepEqual(valid, {});
});

test('validateLumiereBooking validates name, phone, and treatment selection', () => {
  const invalid = validateLumiereBooking({
    name: 'A',
    phone: 'bad',
    treatment: '',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.treatment);

  const valid = validateLumiereBooking({
    name: 'Layla Mansoor',
    phone: '+971 55 318 4420',
    treatment: 'Hollywood Smile',
  });
  assert.deepEqual(valid, {});
});

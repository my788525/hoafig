import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCaHoaOutsourcing,
  DAVIS_STIRLING_BASELINE_CHECKLIST,
  DEFAULT_FULL_SERVICE_PER_UNIT
} from '../src/lib/caHoaOutsourcing.ts';

test('calculates 8-unit California condo HOA partial outsourcing vs full-service savings', () => {
  const result = calculateCaHoaOutsourcing({
    totalUnits: 8,
    avgMonthlyDues: 450,
    selfManagedAccountingCost: 180,
    partialOutsourcingQuote: 480
  });

  assert.equal(result.totalUnits, 8);
  assert.equal(result.totalMonthlyDuesPool, 3600);
  assert.equal(result.selfManagedPerUnitMonthly, 22.5);
  assert.equal(result.partialOutsourcingPerUnitMonthly, 60);
  assert.equal(result.fullServicePerUnitMonthly, DEFAULT_FULL_SERVICE_PER_UNIT);
  assert.equal(result.fullServiceTotalMonthly, 1080);
  assert.equal(result.monthlySavingsVsFullService, 600);
  assert.equal(result.annualSavingsVsFullService, 7200);
  assert.equal(result.annualCostSelfManaged, 2160);
  assert.equal(result.annualCostPartialOutsourcing, 5760);
  assert.equal(result.annualCostFullService, 12960);
  assert.ok(Math.abs(result.partialMgmtFeePctOfDues - 13.333333) < 0.001);
  assert.equal(result.fullServiceFeePctOfDues, 30);
});

test('supports custom full-service benchmark and negative savings when partial quote is higher', () => {
  const result = calculateCaHoaOutsourcing({
    totalUnits: 10,
    avgMonthlyDues: 500,
    selfManagedAccountingCost: 200,
    partialOutsourcingQuote: 1200,
    fullServicePerUnitBenchmark: 100
  });

  assert.equal(result.fullServiceTotalMonthly, 1000);
  assert.equal(result.monthlySavingsVsFullService, -200);
  assert.equal(result.annualSavingsVsFullService, -2400);
});

test('guards against zero or negative inputs', () => {
  const result = calculateCaHoaOutsourcing({
    totalUnits: 0,
    avgMonthlyDues: -100,
    selfManagedAccountingCost: -50,
    partialOutsourcingQuote: 0,
    fullServicePerUnitBenchmark: -20
  });

  assert.equal(result.totalUnits, 1);
  assert.equal(result.totalMonthlyDuesPool, 0);
  assert.equal(result.selfManagedPerUnitMonthly, 0);
  assert.equal(result.partialOutsourcingPerUnitMonthly, 0);
  assert.equal(result.fullServicePerUnitMonthly, 0);
  assert.equal(result.partialMgmtFeePctOfDues, 0);
});

test('includes Davis-Stirling Civil Code §§ 5300, 5500, 5550 in baseline checklist', () => {
  const statutes = DAVIS_STIRLING_BASELINE_CHECKLIST.map((item) => item.statute);
  assert.ok(statutes.some((s) => s.includes('5300')));
  assert.ok(statutes.some((s) => s.includes('5500')));
  assert.ok(statutes.some((s) => s.includes('5550')));
});

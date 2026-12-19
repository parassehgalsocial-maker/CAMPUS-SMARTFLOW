import { describe, expect, it } from 'vitest';
import {
  evaluateTestCase,
  PDF_TEST_CASES,
  runApproachA,
  runApproachB,
  runUnrefinedApproachA,
} from './smartflow';

describe('CAMPUS SMARTFLOW — Refined Approach A (SDD Section 5 & V.6)', () => {
  it('passes Test Case 1 (Normal)', () => {
    const res = evaluateTestCase(PDF_TEST_CASES[0]);
    expect(res.actual.status).toBe('NORMAL');
    expect(res.actual.predicted_queue).toBe(3);
    expect(res.actual.estimated_wait).toBeCloseTo(0.3, 4);
    expect(res.passed).toBe(true);
  });

  it('demonstrates Test Case 2 (Boundary) behavior under strict > vs inclusive >=', () => {
    const strictRes = evaluateTestCase(PDF_TEST_CASES[1], { inclusiveBoundary: false });
    expect(strictRes.actual.predicted_queue).toBe(20);
    expect(strictRes.actual.estimated_wait).toBeCloseTo(2.0, 4);
    // Under strict '>', 2.0 > 2 is false -> NORMAL
    expect(strictRes.actual.status).toBe('NORMAL');
    expect(strictRes.passed).toBe(false);

    // Under boundary-inclusive '>=', 2.0 >= 2 -> MODERATE_QUEUE (matches PDF Section 6 expected output)
    const inclusiveRes = evaluateTestCase(PDF_TEST_CASES[1], { inclusiveBoundary: true });
    expect(inclusiveRes.actual.status).toBe('MODERATE_QUEUE');
    expect(inclusiveRes.passed).toBe(true);
  });

  it('passes Test Case 3 (No-action)', () => {
    const res = evaluateTestCase(PDF_TEST_CASES[2]);
    expect(res.actual.status).toBe('NORMAL');
    expect(res.actual.predicted_queue).toBe(0);
    expect(res.actual.estimated_wait).toBe(0);
    expect(res.passed).toBe(true);
  });

  it('passes Test Case 4 (Edge case: negative arrival/queue & zero capacity)', () => {
    const res = evaluateTestCase(PDF_TEST_CASES[3]);
    expect(res.actual.safe_arrival).toBe(0);
    expect(res.actual.safe_queue).toBe(0);
    expect(res.actual.safe_cap).toBe(1);
    expect(res.actual.status).toBe('NORMAL');
    expect(res.actual.predicted_queue).toBe(0);
    expect(res.actual.estimated_wait).toBe(0);
    expect(res.passed).toBe(true);
  });

  it('flags SEVERE_CONGESTION when estimated_wait exceeds high_limit', () => {
    const res = runApproachA({
      arrival_rate: 80,
      capacity: 10,
      current_queue: 20,
      warn_limit: 2,
      high_limit: 5,
    });
    expect(res.predicted_queue).toBe(90);
    expect(res.estimated_wait).toBe(9);
    expect(res.status).toBe('SEVERE_CONGESTION');
  });
});

describe('AI Evaluation & Refinement (Section V.6 Weakness Comparison)', () => {
  it('shows unrefined algorithm produces invalid negative output while refined clamps safely', () => {
    const weaknessInput = {
      arrival_rate: -4,
      capacity: 10,
      current_queue: -2,
      warn_limit: 2,
      high_limit: 5,
    };
    const before = runUnrefinedApproachA(weaknessInput);
    expect(before.hasInvalidNegativeOutput).toBe(true);
    expect(before.predicted_queue).toBeLessThan(0);

    const after = runApproachA(weaknessInput);
    expect(after.predicted_queue).toBe(0);
    expect(after.estimated_wait).toBe(0);
    expect(after.status).toBe('NORMAL');
  });
});

describe('Approach B — Moving Average + Trend Step Controller', () => {
  it('returns RAMP_UP_THROUGHPUT when adjusted demand > service rate and trend > 0', () => {
    const out = runApproachB({
      history_arrivals: [30, 38, 45, 62],
      current_service_rate: 42,
    });
    expect(out.trend).toBe(17);
    expect(out.action).toBe('RAMP_UP_THROUGHPUT');
  });

  it('returns EASE_TO_BASELINE when adjusted demand < 0.5 * service rate and trend < 0', () => {
    const out = runApproachB({
      history_arrivals: [25, 20, 14, 8],
      current_service_rate: 40,
    });
    expect(out.trend).toBe(-6);
    expect(out.action).toBe('EASE_TO_BASELINE');
  });

  it('returns HOLD_CURRENT when demand is steady within service bounds', () => {
    const out = runApproachB({
      history_arrivals: [30, 32, 31, 31],
      current_service_rate: 40,
    });
    expect(out.action).toBe('HOLD_CURRENT');
  });
});

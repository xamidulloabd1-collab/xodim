import { describe, it, expect } from 'vitest';
import { calculateRemainingAllowance, hasApprovedOverlap } from '@/absence/leave-engine/balance';

describe('Leave', () => {
  it('21 - 5 = 16', () => {
    expect(calculateRemainingAllowance({
      openingAllowance: 21, accruedAllowance: 0, approvedAdjustments: 0, consumedLeave: 5,
    })).toBe(16);
  });
  it('Overlapping approved leave rejected', () => {
    expect(hasApprovedOverlap(
      [{ startDate: '2026-01-10', endDate: '2026-01-15', status: 'approved' }],
      '2026-01-12', '2026-01-18'
    )).toBe(true);
  });
});

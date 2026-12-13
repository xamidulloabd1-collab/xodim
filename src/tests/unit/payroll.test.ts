import { describe, it, expect } from 'vitest';
import { calculateProratedBase, calculateGross, calculateNet, calculateHourlyOvertime } from '@/compensation/payroll-engine/calculator';

describe('Payroll Scenarios', () => {
  it('A: Prorated base salary', () => {
    expect(calculateProratedBase('4000000', 152, 160)).toBe('3800000.00');
  });
  it('B: Gross with bonus and allowance', () => {
    expect(calculateGross('3800000', '500000', '200000')).toBe('4500000.00');
  });
  it('C: Net after deductions', () => {
    expect(calculateNet('4500000', '10', '100000')).toBe('3950000.00');
  });
  it('D: Hourly overtime', () => {
    const r = calculateHourlyOvertime(160, '25000', 8, '1.5');
    expect(r.regular).toBe('4000000.00');
    expect(r.overtime).toBe('300000.00');
    expect(r.total).toBe('4300000.00');
  });
});

import { describe, it, expect } from 'vitest';
import Decimal from 'decimal.js';
import { calculatePayroll } from '@/compensation/payroll-engine/engine';

describe('Payroll Engine', () => {
  it('Scenario A — Monthly proration', () => {
    const result = calculatePayroll({
      baseAmount: new Decimal(4_000_000),
      standardHours: new Decimal(160),
      eligibleHours: new Decimal(152),
      overtimeHours: new Decimal(0),
      overtimeMultiplier: new Decimal(1),
      bonuses: new Decimal(0),
      allowances: new Decimal(0),
      deductions: [],
    });
    expect(result.proratedBase.toNumber()).toBe(3_800_000);
  });

  it('Scenario B — Bonus and allowance', () => {
    const result = calculatePayroll({
      baseAmount: new Decimal(3_800_000),
      standardHours: new Decimal(1),
      eligibleHours: new Decimal(1),
      overtimeHours: new Decimal(0),
      overtimeMultiplier: new Decimal(1),
      bonuses: new Decimal(500_000),
      allowances: new Decimal(200_000),
      deductions: [],
    });
    expect(result.gross.toNumber()).toBe(4_500_000);
  });

  it('Scenario C — Configured deductions', () => {
    const result = calculatePayroll({
      baseAmount: new Decimal(4_500_000),
      standardHours: new Decimal(1),
      eligibleHours: new Decimal(1),
      overtimeHours: new Decimal(0),
      overtimeMultiplier: new Decimal(1),
      bonuses: new Decimal(0),
      allowances: new Decimal(0),
      deductions: [
        { type: 'percentage', value: new Decimal(10) },
        { type: 'fixed', value: new Decimal(100_000) },
      ],
    });
    expect(result.net.toNumber()).toBe(3_950_000);
  });

  it('Scenario D — Hourly overtime', () => {
    const result = calculatePayroll({
      baseAmount: new Decimal(4_000_000),
      standardHours: new Decimal(160),
      eligibleHours: new Decimal(160),
      overtimeHours: new Decimal(8),
      overtimeMultiplier: new Decimal(1.5),
      bonuses: new Decimal(0),
      allowances: new Decimal(0),
      deductions: [],
    });
    expect(result.overtimePay.toNumber()).toBe(300_000);
    expect(result.gross.toNumber()).toBe(4_300_000);
  });
});

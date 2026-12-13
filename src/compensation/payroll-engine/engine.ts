import Decimal from 'decimal.js';

export interface PayrollInput {
  baseAmount: Decimal;
  standardHours: Decimal;
  eligibleHours: Decimal;
  overtimeHours: Decimal;
  overtimeMultiplier: Decimal;
  bonuses: Decimal;
  allowances: Decimal;
  deductions: { type: 'percentage' | 'fixed'; value: Decimal }[];
}

export interface PayrollResult {
  proratedBase: Decimal;
  overtimePay: Decimal;
  gross: Decimal;
  totalDeductions: Decimal;
  net: Decimal;
}

export function calculatePayroll(input: PayrollInput): PayrollResult {
  const {
    baseAmount,
    standardHours,
    eligibleHours,
    overtimeHours,
    overtimeMultiplier,
    bonuses,
    allowances,
    deductions,
  } = input;

  // Prorated base salary
  let proratedBase: Decimal;
  if (standardHours.isZero()) {
    proratedBase = new Decimal(0);
  } else {
    proratedBase = baseAmount.mul(eligibleHours).div(standardHours);
  }

  // Overtime calculation (hourly rate derived from monthly base / standard hours)
  const hourlyRate = standardHours.isZero()
    ? new Decimal(0)
    : baseAmount.div(standardHours);
  const overtimePay = overtimeHours.mul(hourlyRate).mul(overtimeMultiplier);

  // Gross
  const gross = proratedBase.add(overtimePay).add(bonuses).add(allowances);

  // Deductions
  let totalDeductions = new Decimal(0);
  for (const d of deductions) {
    if (d.type === 'percentage') {
      totalDeductions = totalDeductions.add(gross.mul(d.value).div(100));
    } else {
      totalDeductions = totalDeductions.add(d.value);
    }
  }

  const net = gross.sub(totalDeductions);

  return { proratedBase, overtimePay, gross, totalDeductions, net };
}

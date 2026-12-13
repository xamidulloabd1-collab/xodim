import Decimal from 'decimal.js';

export const Money = Decimal.clone({
  precision: 28,
  rounding: Decimal.ROUND_HALF_UP,
});

export function money(value: string | number): Decimal {
  return new Money(value.toString());
}

export function calculateProratedBase(
  monthlyBase: string,
  eligibleMinutes: number,
  standardMinutes: number
): string {
  if (standardMinutes === 0) return '0.00';
  return money(monthlyBase)
    .times(eligibleMinutes)
    .div(standardMinutes)
    .toDP(2, Money.rounding)
    .toFixed(2);
}

export function calculateGross(base: string, bonus: string, allowance: string): string {
  return money(base).plus(money(bonus)).plus(money(allowance)).toFixed(2);
}

export function calculateNet(gross: string, percentageDeduction: string, fixedDeduction: string): string {
  const g = money(gross);
  const pct = g.times(money(percentageDeduction).div(100)).toDP(2);
  return g.minus(pct).minus(money(fixedDeduction)).toFixed(2);
}

export function calculateHourlyOvertime(
  regularHours: number,
  hourlyRate: string,
  overtimeHours: number,
  multiplier: string
): { regular: string; overtime: string; total: string } {
  const rate = money(hourlyRate);
  const regular = rate.times(regularHours).toDP(2);
  const overtime = rate.times(overtimeHours).times(money(multiplier)).toDP(2);
  return {
    regular: regular.toFixed(2),
    overtime: overtime.toFixed(2),
    total: regular.plus(overtime).toFixed(2),
  };
}

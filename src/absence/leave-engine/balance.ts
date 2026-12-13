export interface LeaveBalanceInput {
  openingAllowance: number;
  accruedAllowance: number;
  approvedAdjustments: number;
  consumedLeave: number;
}

export function calculateRemainingAllowance(input: LeaveBalanceInput): number {
  return (
    input.openingAllowance +
    input.accruedAllowance +
    input.approvedAdjustments -
    input.consumedLeave
  );
}

export interface LeaveRange {
  startDate: string;
  endDate: string;
  status: string;
}

export function hasApprovedOverlap(existing: LeaveRange[], newStart: string, newEnd: string): boolean {
  return existing.some((r) => {
    if (r.status !== 'approved') return false;
    return newStart <= r.endDate && newEnd >= r.startDate;
  });
}

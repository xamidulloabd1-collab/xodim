'use client';
import { LeaveWorkspace } from '@/absence/requests/LeaveWorkspace';

export default function LeavePage() {
  const activeOrgId = 'default';
  return <LeaveWorkspace activeOrgId={activeOrgId} />;
}

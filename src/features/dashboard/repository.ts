import 'server-only';
import { dashboardCountsQuery } from '@/lib/db/core';
import { getDb } from '@/lib/db/sqlite';

export async function dashboard() {
  const row = dashboardCountsQuery(getDb());
  return {
    totalCopies: row.total_copies,
    availableCopies: row.available_copies,
    activeLoans: row.active_loans,
    overdueLoans: row.overdue_loans,
    borrowerCount: row.borrower_count,
  };
}

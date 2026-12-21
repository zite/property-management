import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildBalanceSheet } from '../server/reports/balances';

/** Balance sheet as of a date with an assets = liabilities + equity check. See `components/reports/catalog.ts` for its parameters and `server/reports/balances.ts` for how every figure is derived. */
export const reportBalanceSheet = signedInFn({
  method: 'POST',
  description: 'Balance sheet as of a date with an assets = liabilities + equity check.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildBalanceSheet(await openReport('balance-sheet', context, input)));

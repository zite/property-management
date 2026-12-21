import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildTrialBalance } from '../server/reports/balances';

/** Trial balance as of a date: every account’s debit or credit balance. See `components/reports/catalog.ts` for its parameters and `server/reports/balances.ts` for how every figure is derived. */
export const reportTrialBalance = signedInFn({
  method: 'POST',
  description: 'Trial balance as of a date: every account’s debit or credit balance.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildTrialBalance(await openReport('trial-balance', context, input)));

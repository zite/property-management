import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildDeposits } from '../server/reports/receivables';

/** Security deposits held by lease as of a date. See `components/reports/catalog.ts` for its parameters and `server/reports/receivables.ts` for how every figure is derived. */
export const reportDeposits = signedInFn({
  method: 'POST',
  description: 'Security deposits held by lease as of a date.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildDeposits(await openReport('deposits', context, input)));

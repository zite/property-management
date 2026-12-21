import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildGeneralLedger } from '../server/reports/generalLedger';

/** General ledger for a period: account summary, or paged lines with running balances. See `components/reports/catalog.ts` for its parameters and `server/reports/generalLedger.ts` for how every figure is derived. */
export const reportGeneralLedger = signedInFn({
  method: 'POST',
  description: 'General ledger for a period: account summary, or paged lines with running balances.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildGeneralLedger(await openReport('general-ledger', context, input)));

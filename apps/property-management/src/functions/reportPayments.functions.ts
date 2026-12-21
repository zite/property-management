import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildPayments } from '../server/reports/receivables';

/** Payments received in a period by method and property, with every payment. See `components/reports/catalog.ts` for its parameters and `server/reports/receivables.ts` for how every figure is derived. */
export const reportPayments = signedInFn({
  method: 'POST',
  description: 'Payments received in a period by method and property, with every payment.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildPayments(await openReport('payments', context, input)));

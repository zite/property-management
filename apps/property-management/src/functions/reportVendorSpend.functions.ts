import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildVendorSpend } from '../server/reports/operations';

/** Vendor payments for a calendar year with 1099 status and a filing table. See `components/reports/catalog.ts` for its parameters and `server/reports/operations.ts` for how every figure is derived. */
export const reportVendorSpend = signedInFn({
  method: 'POST',
  description: 'Vendor payments for a calendar year with 1099 status and a filing table.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildVendorSpend(await openReport('vendor-spend', context, input)));

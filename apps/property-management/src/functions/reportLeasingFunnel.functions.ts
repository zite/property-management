import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildLeasingFunnel } from '../server/reports/leasing';

/** Leasing funnel for a period: inquiries, applications, approvals, leases and conversion. See `components/reports/catalog.ts` for its parameters and `server/reports/leasing.ts` for how every figure is derived. */
export const reportLeasingFunnel = signedInFn({
  method: 'POST',
  description: 'Leasing funnel for a period: inquiries, applications, approvals, leases and conversion.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildLeasingFunnel(await openReport('leasing-funnel', context, input)));

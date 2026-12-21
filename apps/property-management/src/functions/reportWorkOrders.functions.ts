import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildWorkOrders } from '../server/reports/operations';

/** Work orders opened and completed, days to complete, open aging and costs. See `components/reports/catalog.ts` for its parameters and `server/reports/operations.ts` for how every figure is derived. */
export const reportWorkOrders = signedInFn({
  method: 'POST',
  description: 'Work orders opened and completed, days to complete, open aging and costs.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildWorkOrders(await openReport('work-orders', context, input)));

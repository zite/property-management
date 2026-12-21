import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildExpirations } from '../server/reports/leasing';

/** Leases expiring in the next months with renewal status and rent against market. See `components/reports/catalog.ts` for its parameters and `server/reports/leasing.ts` for how every figure is derived. */
export const reportExpirations = signedInFn({
  method: 'POST',
  description: 'Leases expiring in the next months with renewal status and rent against market.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildExpirations(await openReport('lease-expirations', context, input)));

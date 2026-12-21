import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildOccupancy } from '../server/reports/occupancy';

/** Occupancy by property as of a date, with the 12-month trend. See `components/reports/catalog.ts` for its parameters and `server/reports/occupancy.ts` for how every figure is derived. */
export const reportOccupancy = signedInFn({
  method: 'POST',
  description: 'Occupancy by property as of a date, with the 12-month trend.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildOccupancy(await openReport('occupancy', context, input)));

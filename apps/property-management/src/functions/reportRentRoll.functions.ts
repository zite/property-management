import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildRentRoll } from '../server/reports/rentRoll';

/** Rent roll as of a date: units, residents, lease and market rent, deposits and balances. See `components/reports/catalog.ts` for its parameters and `server/reports/rentRoll.ts` for how every figure is derived. */
export const reportRentRoll = signedInFn({
  method: 'POST',
  description: 'Rent roll as of a date: units, residents, lease and market rent, deposits and balances.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildRentRoll(await openReport('rent-roll', context, input)));

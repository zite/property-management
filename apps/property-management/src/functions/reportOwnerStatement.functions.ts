import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildOwnerStatement } from '../server/reports/statements';

/** Owner statement for an owner and period, per property, cash basis. See `components/reports/catalog.ts` for its parameters and `server/reports/statements.ts` for how every figure is derived. */
export const reportOwnerStatement = signedInFn({
  method: 'POST',
  description: 'Owner statement for an owner and period, per property, cash basis.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildOwnerStatement(await openReport('owner-statement', context, input)));

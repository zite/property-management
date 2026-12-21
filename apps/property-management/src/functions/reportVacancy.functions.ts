import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildVacancy } from '../server/reports/leasing';

/** Vacant and on-notice units with days vacant, estimated loss, readiness and listing status. See `components/reports/catalog.ts` for its parameters and `server/reports/leasing.ts` for how every figure is derived. */
export const reportVacancy = signedInFn({
  method: 'POST',
  description: 'Vacant and on-notice units with days vacant, estimated loss, readiness and listing status.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildVacancy(await openReport('vacancy', context, input)));

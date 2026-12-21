import { signedInFn } from 'zitejs/start';
import { openReport, ReportInput } from '../server/reports/common';
import { buildIncomeStatement } from '../server/reports/incomeStatement';

/** Income statement for a period, cash or accrual, by month or property. See `components/reports/catalog.ts` for its parameters and `server/reports/incomeStatement.ts` for how every figure is derived. */
export const reportIncomeStatement = signedInFn({
  method: 'POST',
  description: 'Income statement for a period, cash or accrual, by month or property.',
})
  .validator(ReportInput)
  .handler(async ({ data: input, context }) => buildIncomeStatement(await openReport('income-statement', context, input)));

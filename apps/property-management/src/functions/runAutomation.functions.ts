import { signedInFn } from 'zitejs/start';
import { assertCan, getActor } from '@project/shared/server/actor';
import { runAutomation as runDaily } from '@project/shared/server/automation';

/** Run now, from Settings → Automation. The same run happens every day at 6am on its own. */
export const runAutomation = signedInFn({
  method: 'POST',
  description: 'Run the daily automation now (admins)',
}).handler(async ({ context }) => {
  assertCan(await getActor(context), 'settings.manage');
  return runDaily();
});

export type RunAutomationOutputType = Awaited<ReturnType<typeof runAutomation>>;

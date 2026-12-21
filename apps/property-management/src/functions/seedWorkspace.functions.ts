import { z } from 'zod/v3';
import { signedInFn } from 'zitejs/start';
import { runSeedWorkspace } from '../server/seedWorkspace';

export const seedWorkspace = signedInFn({
  method: 'POST',
  description: 'Load the sample property management company into an empty workspace, one phase per call (admins)',
})
  .validator(z.object({}))
  .handler(async ({ context }) => runSeedWorkspace(context));

export type SeedWorkspaceOutputType = Awaited<ReturnType<typeof seedWorkspace>>;

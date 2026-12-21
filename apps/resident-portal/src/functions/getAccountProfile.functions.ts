import { z } from 'zod/v3';
import { signedInFn, ZiteError } from 'zitejs/start';
import { getIdentity } from '../server/identity';

/** The signed-in person's contact details as the company has them. */
export const getAccountProfile = signedInFn({
  method: 'POST',
  description: 'The signed-in person’s name, email and resident phone number',
})
  .validator(z.object({}))
  .handler(async ({ context }) => {
    const identity = await getIdentity(context);
    if (!identity) throw new ZiteError('Sign in to continue', 'UNAUTHORIZED');
    return {
      name: identity.name,
      email: identity.email,
      resident: identity.tenant ? { name: identity.tenant.name, phone: identity.tenant.phone } : null,
      applications: identity.applications,
    };
  });

export type GetAccountProfileOutputType = Awaited<ReturnType<typeof getAccountProfile>>;

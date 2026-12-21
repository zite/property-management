import { z } from 'zod/v3';
import { publicFn } from 'zitejs/start';
import { getSettings, isStripeConfigured, rememberPortalUrl } from '@project/shared/server/settings';

/**
 * The portal's public face: branding, contact details and which features the
 * organization has switched on. Anyone can call it — nothing here is private.
 */
export const getPortal = publicFn({
  method: 'POST',
  description: 'Public branding, contact details and enabled portal features',
})
  .validator(z.object({}))
  .handler(async () => {
    const settings = await rememberPortalUrl(await getSettings());
    return {
      settings: {
        organizationName: settings.organizationName,
        logoUrl: settings.logoUrl,
        brandColor: settings.brandColor,
        phone: settings.phone,
        emergencyPhone: settings.emergencyPhone,
        supportEmail: settings.supportEmail,
        websiteUrl: settings.websiteUrl,
        address: settings.address,
        officeHours: settings.officeHours,
        currency: settings.currency,
        portalHeadline: settings.portalHeadline,
        portalIntro: settings.portalIntro,
        paymentInstructions: settings.paymentInstructions,
        applicationFee: settings.applicationFee,
        incomeMultiple: settings.incomeMultiple,
      },
      features: {
        onlinePayments: settings.onlinePayments,
        // Card and bank payments need the organization's own Stripe account connected to this app.
        stripeReady: settings.onlinePayments && isStripeConfigured(),
        maintenanceRequests: settings.maintenanceRequests,
        applications: settings.applicationsOpen,
      },
    };
  });

export type GetPortalOutputType = Awaited<ReturnType<typeof getPortal>>;

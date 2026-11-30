// NEXT_PUBLIC_* values are inlined at build time, so each one must be referenced literally.
export const env = {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    emailJs: {
        serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '',
        templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '',
        publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? ''
    }
} as const;

/**
 * EmailJS config from Vite env (preferred in production hosting).
 * Fallbacks keep forms working if env vars are missing during first deploy.
 * Restrict allowed domains in the EmailJS dashboard.
 */
const env = import.meta.env;

export const emailjsConfig = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID || 'service_t4gxx18',
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY || 'eUUvNntBhps_2v1lN',
  templates: {
    contact: env.VITE_EMAILJS_CONTACT_TEMPLATE_ID || 'template_5rqal4a',
    volunteer: env.VITE_EMAILJS_VOLUNTEER_TEMPLATE_ID || 'template_6kx6tx6',
  },
};

export function assertEmailjsConfig(templateId) {
  if (!emailjsConfig.serviceId || !emailjsConfig.publicKey || !templateId) {
    throw new Error('EmailJS is not configured. Check your .env / host environment variables.');
  }
}

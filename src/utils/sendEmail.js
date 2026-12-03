import emailjs from '@emailjs/browser';
import { assertEmailjsConfig, emailjsConfig } from '../config/emailjs';

/**
 * Send a form payload via EmailJS.
 * @param {string} templateId
 * @param {Record<string, string>} templateParams
 */
export async function sendEmail(templateId, templateParams) {
  assertEmailjsConfig(templateId);
  return emailjs.send(emailjsConfig.serviceId, templateId, templateParams, {
    publicKey: emailjsConfig.publicKey,
  });
}

/** User-facing message; keeps provider details in the console only. */
export function getSendFailureMessage(error, fallback = 'Failed to send. Please try again.') {
  if (import.meta.env.DEV && error?.text) {
    return `${fallback} (${error.text})`;
  }
  return fallback;
}

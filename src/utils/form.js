const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trim all string fields on a form state object. */
export function sanitizeForm(formState) {
  return Object.fromEntries(
    Object.entries(formState).map(([key, value]) => [key, String(value ?? '').trim()]),
  );
}

export function isValidEmail(email) {
  return EMAIL_RE.test(email);
}

/**
 * Validate required fields. Returns an errors map (empty if valid).
 * @param {Record<string, string>} data - sanitized form data
 * @param {string[]} requiredKeys
 * @param {{ emailKey?: string }} [options]
 */
export function validateRequired(data, requiredKeys, options = {}) {
  const errors = {};
  for (const key of requiredKeys) {
    if (!data[key]) {
      errors[key] = 'This field is required.';
    }
  }
  const emailKey = options.emailKey ?? 'email';
  if (data[emailKey] && !isValidEmail(data[emailKey])) {
    errors[emailKey] = 'Please enter a valid email address.';
  }
  return errors;
}

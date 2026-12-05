// Format checks for the enquiry form. They catch typing mistakes and made-up
// values; they cannot prove that a mailbox or phone number really exists.

const EMAIL_PATTERN =
  /^[a-z0-9_](?:[a-z0-9._%+-]*[a-z0-9_%+-])?@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

const DOMAIN_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'gmail.om': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
};

/** Returns an error message, or '' when the address is acceptable. */
export function getEmailError(value: string): string {
  const email = value.trim();
  if (!email) return 'Please enter your email address.';
  if (email.length > 160 || email.includes('..') || !EMAIL_PATTERN.test(email)) {
    return 'Please enter a valid email address, like name@gmail.com.';
  }
  const [user, domain] = email.toLowerCase().split('@');
  const fixed = DOMAIN_TYPOS[domain] ?? domain.replace(/\.(con|cmo|comm|vom)$/, '.com');
  return fixed === domain ? '' : `Check the spelling. Did you mean ${user}@${fixed}?`;
}

/** Keeps digits only and drops a typed or pasted +91 / 0 prefix. */
export function cleanPhone(value: string): string {
  let digits = value.replace(/\D/g, '').replace(/^0+/, '');
  if (value.trim().startsWith('+91') && digits.length > 10) digits = digits.slice(2);
  if (digits.startsWith('91') && digits.length >= 12) digits = digits.slice(2);
  // A number starting 91 may still be a country code being typed, so allow two more digits.
  return digits.slice(0, digits.startsWith('91') ? 12 : 10);
}

/** Expects the output of cleanPhone: an Indian mobile number without +91. */
export function getPhoneError(digits: string): string {
  if (!digits) return 'Please enter your mobile number.';
  if (digits.length !== 10) return 'Mobile number must be exactly 10 digits.';
  if (!/^[6-9]/.test(digits)) return 'Indian mobile numbers start with 6, 7, 8 or 9.';
  if (/^(\d)\1{9}$/.test(digits)) return 'Please enter your real mobile number.';
  return '';
}

export const CONTACT_LIMITS = Object.freeze({
  nameMin: 2,
  nameMax: 80,
  subjectMin: 3,
  subjectMax: 120,
  messageMin: 20,
  messageMax: 1500,
});

export const CONTACT_FIELDS = ['name', 'email', 'subject', 'message'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactField(field, rawValue) {
  const value = typeof rawValue === 'string' ? rawValue.trim() : '';

  switch (field) {
    case 'name':
      if (!value) return 'Please enter your full name.';
      if (value.length < CONTACT_LIMITS.nameMin) return 'Your name should be at least 2 characters.';
      if (value.length > CONTACT_LIMITS.nameMax) return 'Your name should be 80 characters or fewer.';
      return '';

    case 'email':
      if (!value) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(value)) return 'Please enter a valid email address, such as name@example.com.';
      return '';

    case 'subject':
      if (!value) return 'Please add a subject.';
      if (value.length < CONTACT_LIMITS.subjectMin) return 'Subject should be at least 3 characters.';
      if (value.length > CONTACT_LIMITS.subjectMax) return 'Subject should be 120 characters or fewer.';
      return '';

    case 'message':
      if (!value) return 'Please write a message.';
      if (value.length < CONTACT_LIMITS.messageMin) {
        return 'Please share at least 20 characters so your message is clear.';
      }
      if (value.length > CONTACT_LIMITS.messageMax) return 'Message should be 1,500 characters or fewer.';
      return '';

    default:
      return '';
  }
}

export function validateContactForm(values) {
  return CONTACT_FIELDS.reduce((errors, field) => {
    errors[field] = validateContactField(field, values[field]);
    return errors;
  }, {});
}

export function formatMailto(values, toEmail) {
  const subject = `${values.subject.trim()} — enquiry from ${values.name.trim()}`;
  const body = `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`;
  return `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatMessageText(values) {
  return `Subject: ${values.subject.trim()}\n\n${values.message.trim()}\n\nFrom: ${values.name.trim()} <${values.email.trim()}>`;
}

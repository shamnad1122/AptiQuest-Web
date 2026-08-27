export function validateRequired(value: string, fieldName: string): string | null {
  if (!value.trim()) {
    return `${fieldName} is required`;
  }
  return null;
}

export function validateEmail(value: string): string | null {
  const required = validateRequired(value, 'Email');
  if (required) {
    return required;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value.trim())) {
    return 'Enter a valid email address';
  }

  return null;
}

export function validatePassword(value: string): string | null {
  const required = validateRequired(value, 'Password');
  if (required) {
    return required;
  }

  if (value.length < 6) {
    return 'Password must be at least 6 characters';
  }

  return null;
}

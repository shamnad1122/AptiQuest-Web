export function validateExampleId(value: string): string | null {
  if (!value.trim()) {
    return 'Id is required';
  }
  return null;
}

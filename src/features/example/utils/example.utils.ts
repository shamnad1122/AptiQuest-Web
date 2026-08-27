export function getExampleDetailPath(id: string): string {
  return `/example?id=${encodeURIComponent(id)}`;
}

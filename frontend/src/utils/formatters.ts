export function formatStatus(value: string) {
  return value.toUpperCase();
}

export function formatBytes(bytes: number) {
  if (bytes === 0) return '0 B';

  const sizes = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), sizes.length - 1);
  const value = bytes / 1024 ** index;

  return `${value.toFixed(value < 10 && index > 0 ? 1 : 0)} ${sizes[index]}`;
}

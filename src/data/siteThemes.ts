export const themeOptions = [
  { id: 'green', label: 'Green' },
  { id: 'brown', label: 'Brown' },
  { id: 'blue', label: 'Blue' },
] as const;

export const defaultTheme = 'blue' satisfies (typeof themeOptions)[number]['id'];
export const themeStorageKey = 'blue-heaven-theme';

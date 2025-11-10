export const colors = {
  bg: '#111111',
  surface: '#272727',
  surface2: '#232323',
  border: '#2F2F2F',
  text: '#FFFFFF',
  textMuted: '#919191',
  line: '#D0D0D0',
  primary: '#2F6232',
  primaryBright: '#319837',
};

export const radius = { sm: 10, md: 12, lg: 16, xl: 20, '2xl': 24 };
export const spacing = { xs: 6, sm: 8, md: 12, lg: 16, xl: 24, '2xl': 32 };

export const typography = {
  title: { fontSize: 28, fontWeight: '700' as const, color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted },
  label: { fontSize: 13, color: colors.textMuted },
  body: { fontSize: 16, color: colors.text },
  button: { fontSize: 16, fontWeight: '600' as const, color: colors.text },
};

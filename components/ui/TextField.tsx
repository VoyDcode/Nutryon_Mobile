import { forwardRef } from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { colors, radius, spacing, typography as T } from '../../libs/ui/theme';

type Props = TextInputProps & { label?: string; hint?: string };
const TextField = forwardRef<TextInput, Props>(({ label, hint, style, ...props }, ref) => {
  return (
    <View style={{ gap: 6 }}>
      {!!label && <Text style={T.label}>{label}</Text>}
      <TextInput
        ref={ref}
        placeholderTextColor={colors.textMuted}
        style={[styles.input, style]}
        {...props}
      />
      {!!hint && <Text style={[T.label, { fontSize: 12 }]}>{hint}</Text>}
    </View>
  );
});
export default TextField;

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border,
    paddingHorizontal: spacing.lg, paddingVertical: spacing.lg,
    color: colors.text, fontSize: 18,
  },
});

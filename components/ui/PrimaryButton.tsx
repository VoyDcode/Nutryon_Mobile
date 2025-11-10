import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, spacing, typography as T } from '../../libs/ui/theme';

type Props = { title: string; onPress?: () => void; disabled?: boolean; style?: ViewStyle };
export default function PrimaryButton({ title, onPress, disabled, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        (pressed || disabled) && { opacity: 0.6 },
        style,
      ]}
    >
      <Text style={T.button}>{title}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.primary, borderRadius: radius.lg,
    paddingVertical: spacing.lg, alignItems: 'center',
  },
});

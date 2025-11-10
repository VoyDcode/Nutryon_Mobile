import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography as T } from '../../libs/ui/theme';

type Props = { label: string; selected?: boolean; onPress?: () => void };
export default function Chip({ label, selected, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.sel]}>
      <Text style={[T.body, { fontWeight: '600' }, selected && { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  chip: {
    borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg,
    backgroundColor: colors.surface, padding: spacing.lg,
  },
  sel: { backgroundColor: colors.primary, borderColor: colors.primary },
});

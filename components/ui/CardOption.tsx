import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography as T } from '../../libs/ui/theme';

type Props = { title: string; desc?: string; selected?: boolean; onPress?: () => void };
export default function CardOption({ title, desc, selected, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.card, selected && styles.sel]}>
      <Text style={[T.body, { fontWeight: '700' }, selected && { color: colors.text }]}>{title}</Text>
      {!!desc && <Text style={[T.label, selected && { color: colors.text }]}>{desc}</Text>}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface,
    borderRadius: radius.lg, padding: spacing.lg, gap: 4,
  },
  sel: { backgroundColor: colors.primary, borderColor: colors.primary },
});

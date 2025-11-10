import { View } from 'react-native';
import { colors, radius } from '../../libs/ui/theme';

export default function ProgressBar({ value, max, height = 10 }: { value: number; max: number; height?: number }) {
  const pct = Math.max(0, Math.min(1, max > 0 ? value / max : 0));
  return (
    <View style={{ height, borderRadius: radius.lg, backgroundColor: '#3A3A3A', overflow: 'hidden' }}>
      <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: colors.primary }} />
    </View>
  );
}

import { View } from 'react-native';
import { colors, spacing } from '../../libs/ui/theme';

export default function ProgressDots({ total, active }: { total: number; active: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
      {Array.from({ length: total }).map((_, i) => {
        const on = i + 1 <= active;
        return (
          <View key={i}
            style={{
              width: 8, height: 8, borderRadius: 4,
              backgroundColor: on ? colors.primary : '#3A3A3A'
            }}
          />
        );
      })}
    </View>
  );
}

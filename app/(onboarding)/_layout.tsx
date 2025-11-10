import { Stack } from 'expo-router';
import { colors } from '../../libs/ui/theme';

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{
      headerTitle: '',
      headerShadowVisible: false,
      headerStyle: { backgroundColor: colors.bg },
      headerTintColor: '#fff',
      contentStyle: { backgroundColor: colors.bg },
    }} />
  );
}

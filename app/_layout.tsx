import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { colors } from '../libs/ui/theme';

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <Stack screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
      }} />
    </>
  );
}

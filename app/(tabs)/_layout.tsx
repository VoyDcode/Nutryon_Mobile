import { Tabs } from 'expo-router';
import { colors } from '../../libs/ui/theme';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: colors.bg },
      headerTitleStyle: { color: '#fff' },
      tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      tabBarActiveTintColor: colors.primaryBright,
      tabBarInactiveTintColor: '#bbb',
      sceneStyle: { backgroundColor: colors.bg }, // RN 0.81 usa contentStyle nos Stacks; ok manter assim
    }} />
  );
}

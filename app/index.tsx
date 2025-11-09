// app/index.tsx
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { isOnboardingDone } from '../libs/storage/onboarding';

export default function Index() {
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const r = await isOnboardingDone();
        if (mounted) {
          setDone(r);
          setReady(true);
        }
      } catch {
        if (mounted) setReady(true); // mesmo com erro, libera a tela
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Carregando…</Text>
      </View>
    );
  }

  return <Redirect href={done ? '/(tabs)' : '/(onboarding)/idade'} />;
}

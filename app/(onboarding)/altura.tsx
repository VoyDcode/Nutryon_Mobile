import { useEffect, useMemo, useState } from 'react';
import Screen from '../../components/ui/Screen';
import TextField from '../../components/ui/TextField';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ProgressDots from '../../components/ui/ProgressDots';
import { Text } from 'react-native';
import { typography as T } from '../../libs/ui/theme';
import { useRouter } from 'expo-router';
import { getAltura, saveAltura } from '../../libs/storage/onboarding';

export default function AlturaScreen() {
  const router = useRouter();
  const [str, setStr] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const v = await getAltura(); // salvo em cm
      if (v != null) {
        setStr((v / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
      }
      setLoaded(true);
    })();
  }, []);

  const normalized = useMemo(() => str.replace(',', '.').replace(/[^0-9.]/g, ''), [str]);
  const metros = useMemo(() => Number(normalized), [normalized]);
  const cm = useMemo(() => Math.round(metros * 100), [metros]);
  const isValid = Number.isFinite(metros) && metros >= 1.2 && metros <= 2.3;

  if (!loaded) return null;

  return (
    <Screen>
      <ProgressDots total={7} active={3} />
      <Text style={T.title}>Qual sua altura?</Text>
      <Text style={T.subtitle}>Informe em metros (ex.: 1,86)</Text>

      <TextField
        value={str}
        onChangeText={setStr}
        keyboardType="decimal-pad"
        placeholder="Ex.: 1,86"
      />

      <PrimaryButton
        title="Continuar"
        disabled={!isValid}
        onPress={async () => {
          await saveAltura(cm); // salva em cm
          router.push('/(onboarding)/peso');
        }}
      />
    </Screen>
  );
}

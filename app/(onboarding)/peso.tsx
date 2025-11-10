import { useEffect, useMemo, useState } from 'react';
import Screen from '../../components/ui/Screen';
import TextField from '../../components/ui/TextField';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ProgressDots from '../../components/ui/ProgressDots';
import { Text } from 'react-native';
import { typography as T } from '../../libs/ui/theme';
import { useRouter } from 'expo-router';
import { getPeso, savePeso } from '../../libs/storage/onboarding';

export default function PesoScreen() {
  const router = useRouter();
  const [str, setStr] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const v = await getPeso();
      if (v != null) setStr(v.toFixed(2)); // exibe com ponto e 2 casas
      setLoaded(true);
    })();
  }, []);

  const normalized = useMemo(() => str.replace(',', '.').replace(/[^0-9.]/g, ''), [str]);
  const peso = useMemo(() => Number(normalized), [normalized]);
  const isValid = Number.isFinite(peso) && peso >= 30 && peso <= 300;

  if (!loaded) return null;

  return (
    <Screen>
      <ProgressDots total={7} active={4} />
      <Text style={T.title}>Qual seu peso?</Text>
      <Text style={T.subtitle}>Use ponto e 2 casas (ex.: 84.00)</Text>

      <TextField
        value={str}
        onChangeText={setStr}
        keyboardType="decimal-pad"
        placeholder="Ex.: 84.00"
      />

      <PrimaryButton
        title="Continuar"
        disabled={!isValid}
        onPress={async () => {
          await savePeso(peso);
          router.push('/(onboarding)/atividade');
        }}
      />
    </Screen>
  );
}

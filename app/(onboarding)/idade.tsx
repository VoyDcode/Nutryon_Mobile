// app/(onboarding)/idade.tsx
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Text } from 'react-native';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ProgressDots from '../../components/ui/ProgressDots';
import Screen from '../../components/ui/Screen';
import TextField from '../../components/ui/TextField';
import { getIdade, saveIdade } from '../../libs/storage/onboarding';
import { typography as T } from '../../libs/ui/theme';

export default function IdadeScreen() {
  const router = useRouter();
  const [idadeStr, setIdadeStr] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const stored = await getIdade();
      if (stored != null) setIdadeStr(String(stored));
      setLoaded(true);
    })();
  }, []);

  const idadeNum = useMemo(() => Number(idadeStr.replace(/\D/g, '')), [idadeStr]);
  const isValid = Number.isFinite(idadeNum) && idadeNum >= 10 && idadeNum <= 120;

  if (!loaded) return null;

  return (
    <Screen>
      <ProgressDots total={7} active={1} />
      <Text style={T.title}>Qual sua idade?</Text>
      <Text style={T.subtitle}>Informe em anos completos</Text>

      <TextField
        value={idadeStr}
        onChangeText={setIdadeStr}
        keyboardType="number-pad"
        placeholder="Ex.: 22"
        maxLength={3}
      />

      <PrimaryButton title="Continuar" disabled={!isValid} onPress={async () => {
        await saveIdade(idadeNum);
        router.push('/(onboarding)/genero');
      }} />
    </Screen>
  );
}
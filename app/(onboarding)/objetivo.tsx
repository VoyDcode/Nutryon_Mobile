import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import CardOption from '../../components/ui/CardOption';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ProgressDots from '../../components/ui/ProgressDots';
import Screen from '../../components/ui/Screen';
import { Objetivo, getObjetivo, saveObjetivo } from '../../libs/storage/onboarding';
import { typography as T } from '../../libs/ui/theme';

const options: { label: string; value: Objetivo; sub: string }[] = [
  { label: 'Perder peso', value: 'perder',  sub: '-15% das calorias' },
  { label: 'Manter peso', value: 'manter',  sub: 'calorias de manutenção' },
  { label: 'Ganhar peso', value: 'ganhar',  sub: '+15% das calorias' },
];

export default function ObjetivoScreen() {
  const router = useRouter();
  const [value, setValue] = useState<Objetivo | null>(null);

  useEffect(() => {
    (async () => {
      const v = await getObjetivo();
      if (v) setValue(v);
    })();
  }, []);

  return (
    <Screen>
      <ProgressDots total={7} active={6} />
      <Text style={T.title}>Qual seu objetivo?</Text>

      <View style={{ gap: 12 }}>
        {options.map(o => (
          <CardOption
            key={o.value}
            title={o.label}
            desc={o.sub}
            selected={o.value === value}
            onPress={() => setValue(o.value)}
          />
        ))}
      </View>

      <PrimaryButton
        title="Continuar"
        disabled={!value}
        onPress={async () => {
          if (!value) return;
          await saveObjetivo(value);
          router.push('/(onboarding)/requisitos');
        }}
      />
    </Screen>
  );
}

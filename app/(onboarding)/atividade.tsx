import { useEffect, useState } from 'react';
import Screen from '../../components/ui/Screen';
import CardOption from '../../components/ui/CardOption';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ProgressDots from '../../components/ui/ProgressDots';
import { Text, View } from 'react-native';
import { typography as T } from '../../libs/ui/theme';
import { useRouter } from 'expo-router';
import { ActivityLevel, getAtividade, saveAtividade } from '../../libs/storage/onboarding';

const options: { label: string; value: ActivityLevel; desc: string }[] = [
  { label: 'Sedentário', value: 'sedentario', desc: 'Pouco ou nenhum exercício' },
  { label: 'Leve', value: 'leve', desc: '1–3x por semana' },
  { label: 'Moderado', value: 'moderado', desc: '3–5x por semana' },
  { label: 'Intenso', value: 'intenso', desc: '6–7x por semana' },
  { label: 'Muito intenso', value: 'muito_intenso', desc: '2x/dia, físico pesado' },
];

export default function AtividadeScreen() {
  const router = useRouter();
  const [value, setValue] = useState<ActivityLevel | null>(null);

  useEffect(() => {
    (async () => {
      const v = await getAtividade();
      if (v) setValue(v);
    })();
  }, []);

  return (
    <Screen>
      <ProgressDots total={7} active={5} />
      <Text style={T.title}>Nível de atividade</Text>

      <View style={{ gap: 12 }}>
        {options.map(o => (
          <CardOption
            key={o.value}
            title={o.label}
            desc={o.desc}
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
          await saveAtividade(value);
          router.push('/(onboarding)/objetivo');
        }}
      />
    </Screen>
  );
}

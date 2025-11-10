import { useEffect, useState } from 'react';
import Screen from '../../components/ui/Screen';
import Chip from '../../components/ui/Chip';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ProgressDots from '../../components/ui/ProgressDots';
import { Text, View } from 'react-native';
import { typography as T } from '../../libs/ui/theme';
import { useRouter } from 'expo-router';
import { Genero, getGenero, saveGenero } from '../../libs/storage/onboarding';

const options: { label: string; value: Genero }[] = [
  { label: 'Masculino', value: 'M' },
  { label: 'Feminino',  value: 'F' },
  { label: 'Prefiro não informar', value: 'N' },
];

export default function GeneroScreen() {
  const router = useRouter();
  const [value, setValue] = useState<Genero | null>(null);

  useEffect(() => {
    (async () => {
      const v = await getGenero();
      if (v) setValue(v);
    })();
  }, []);

  return (
    <Screen>
      <ProgressDots total={7} active={2} />
      <Text style={T.title}>Qual seu gênero?</Text>

      <View style={{ gap: 12 }}>
        {options.map(opt => (
          <Chip
            key={opt.value}
            label={opt.label}
            selected={value === opt.value}
            onPress={() => setValue(opt.value)}
          />
        ))}
      </View>

      <PrimaryButton
        title="Continuar"
        disabled={!value}
        onPress={async () => {
          if (!value) return;
          await saveGenero(value);
          router.push('/(onboarding)/altura');
        }}
      />
    </Screen>
  );
}

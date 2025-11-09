import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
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
  const isValid = value !== null;

  useEffect(() => {
    (async () => {
      const v = await getGenero();
      if (v) setValue(v);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Qual seu gênero?</Text>
      <View style={styles.group}>
        {options.map(opt => {
          const selected = value === opt.value;
          return (
            <Pressable
              key={opt.value}
              onPress={() => setValue(opt.value)}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        style={[styles.button, !isValid && styles.buttonDisabled]}
        disabled={!isValid}
        onPress={async () => {
          if (!value) return;
          await saveGenero(value);
          router.push('/(onboarding)/altura');
        }}
      >
        <Text style={styles.buttonText}>Continuar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', gap: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  group: { flexDirection: 'column', gap: 12 },
  chip: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 16 },
  chipSelected: { backgroundColor: '#111', borderColor: '#111' },
  chipText: { fontSize: 16 },
  chipTextSelected: { color: '#fff', fontWeight: '600' },
  button: { marginTop: 8, padding: 16, borderRadius: 12, alignItems: 'center', backgroundColor: '#111' },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

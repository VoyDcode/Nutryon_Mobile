import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Objetivo, getObjetivo, saveObjetivo } from '../../libs/storage/onboarding';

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
    <View style={styles.container}>
      <Text style={styles.title}>Qual seu objetivo?</Text>
      <View style={styles.group}>
        {options.map(opt => {
          const selected = value === opt.value;
          return (
            <Pressable
              key={opt.value}
              onPress={() => setValue(opt.value)}
              style={[styles.card, selected && styles.cardSelected]}
            >
              <Text style={[styles.cardTitle, selected && styles.cardTitleSelected]}>{opt.label}</Text>
              <Text style={[styles.cardDesc, selected && styles.cardDescSelected]}>{opt.sub}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        style={[styles.button, !value && styles.buttonDisabled]}
        disabled={!value}
        onPress={async () => {
          if (!value) return;
          await saveObjetivo(value);
          router.push('/(onboarding)/requisitos');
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
  group: { gap: 12 },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 14 },
  cardSelected: { backgroundColor: '#111', borderColor: '#111' },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardDesc: { fontSize: 12, opacity: 0.7 },
  cardTitleSelected: { color: '#fff' },
  cardDescSelected: { color: '#fff' },
  button: { marginTop: 8, padding: 16, borderRadius: 12, alignItems: 'center', backgroundColor: '#111' },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

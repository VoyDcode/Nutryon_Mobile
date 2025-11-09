import { useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { getAltura, saveAltura } from '../../libs/storage/onboarding';

export default function AlturaScreen() {
  const router = useRouter();
  const [str, setStr] = useState('');     // aceita "1,86" ou "1.86"
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const v = await getAltura();       // vem em cm
      if (v != null) {
        // mostra em metros com vírgula, ex.: 1,86
        setStr((v / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
      }
      setLoaded(true);
    })();
  }, []);

  // normaliza: troca vírgula por ponto, mantém apenas dígitos e ponto
  const normalized = useMemo(() => str.replace(',', '.').replace(/[^0-9.]/g, ''), [str]);
  const metros = useMemo(() => Number(normalized), [normalized]);
  // converte para cm (inteiro)
  const cm = useMemo(() => Math.round(metros * 100), [metros]);

  // valida de 1,20 m a 2,30 m
  const isValid = Number.isFinite(metros) && metros >= 1.2 && metros <= 2.3;

  if (!loaded) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Qual sua altura?</Text>
      <Text style={styles.subtitle}>Informe em metros (ex.: 1,86)</Text>

      <TextInput
        style={styles.input}
        value={str}
        onChangeText={setStr}
        keyboardType="decimal-pad"
        placeholder="Ex.: 1,86"
      />

      <Pressable
        style={[styles.button, !isValid && styles.buttonDisabled]}
        disabled={!isValid}
        onPress={async () => {
          await saveAltura(cm); // salva em cm
          router.push('/(onboarding)/peso');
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
  subtitle: { fontSize: 14, opacity: 0.7 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 16, fontSize: 18 },
  button: { marginTop: 4, padding: 16, borderRadius: 12, alignItems: 'center', backgroundColor: '#111' },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

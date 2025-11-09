import { useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { getIdade, saveIdade } from '../../libs/storage/onboarding';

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
    <View style={styles.container}>
      <Text style={styles.title}>Qual sua idade?</Text>
      <Text style={styles.subtitle}>Informe em anos completos</Text>

      <TextInput
        style={styles.input}
        value={idadeStr}
        onChangeText={setIdadeStr}
        keyboardType="number-pad"
        placeholder="Ex.: 22"
        maxLength={3}
      />

      <Pressable
        style={[styles.button, !isValid && styles.buttonDisabled]}
        disabled={!isValid}
        onPress={async () => {
          await saveIdade(idadeNum);
          // Próxima tela do onboarding (vamos criar depois)
          // ex.: router.push('/(onboarding)/genero')
          router.push('/(onboarding)/genero'); // temporário se ainda não criou a próxima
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

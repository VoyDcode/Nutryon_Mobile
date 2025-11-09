import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { getPeso, savePeso } from '../../libs/storage/onboarding';

export default function PesoScreen() {
  const router = useRouter();
  const [str, setStr] = useState('');   // aceita "." ou "," no input
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const v = await getPeso();
      if (v != null) setStr(v.toFixed(2)); // mostra com ponto e 2 casas
      setLoaded(true);
    })();
  }, []);

  // normaliza: vírgula -> ponto; remove o que não for número/ponto
  const normalized = useMemo(() => str.replace(',', '.').replace(/[^0-9.]/g, ''), [str]);
  const peso = useMemo(() => Number(normalized), [normalized]);

  // valida 30.00 a 300.00 kg
  const isValid = Number.isFinite(peso) && peso >= 30 && peso <= 300;

  if (!loaded) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Qual seu peso?</Text>
      <Text style={styles.subtitle}>Use ponto e 2 casas (ex.: 84.00)</Text>

      <TextInput
        style={styles.input}
        value={str}
        onChangeText={setStr}
        keyboardType="decimal-pad"
        placeholder="Ex.: 84.00"
      />

      <Pressable
        style={[styles.button, !isValid && styles.buttonDisabled]}
        disabled={!isValid}
        onPress={async () => {
            await savePeso(peso);                 // salva o peso
            router.push('/(onboarding)/atividade'); // segue o fluxo do onboarding
        }}
        >
            
        <Text style={styles.buttonText}>Concluir</Text>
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

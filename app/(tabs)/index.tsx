// app/(tabs)/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { getAltura, getGenero, getIdade, getPeso, ONB_KEYS, setOnboardingDone } from '../../libs/storage/onboarding';

export default function HomeTab() {
  const router = useRouter();
  const [vals, setVals] = useState<{idade?: number|null; genero?: string|null; altura?: number|null; peso?: number|null}>({});

  useEffect(() => {
    (async () => {
      const idade = await getIdade();
      const genero = await getGenero();
      const altura = await getAltura();
      const peso = await getPeso();
      setVals({ idade, genero, altura, peso });
    })();
  }, []);

  async function resetOnboarding() {
    try {
      await AsyncStorage.multiRemove([
        ONB_KEYS.idade, ONB_KEYS.genero, ONB_KEYS.altura, ONB_KEYS.peso, ONB_KEYS.done
      ]);
      Alert.alert('Onboarding', 'Resetado. Vamos começar de novo.');
      router.replace('/(onboarding)/idade'); // ⇦ vai direto pra 1ª tela
    } catch (e: any) {
      console.error(e);
      Alert.alert('Erro', String(e?.message ?? e));
    }
  }

  async function concluirOnboarding() {
    await setOnboardingDone(true);
    Alert.alert('Onboarding', 'Marcado como concluído.');
    router.replace('/(tabs)'); // ⇦ volta pras tabs
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text>Idade: {vals.idade ?? '-'}</Text>
      <Text>Gênero: {vals.genero ?? '-'}</Text>
      <Text>Altura (cm): {vals.altura ?? '-'}</Text>
      <Text>Peso (kg): {vals.peso ?? '-'}</Text>

      <Pressable style={styles.button} onPress={resetOnboarding}>
        <Text style={styles.buttonText}>Resetar onboarding</Text>
      </Pressable>

      <Pressable style={[styles.button, { backgroundColor: '#444' }]} onPress={concluirOnboarding}>
        <Text style={styles.buttonText}>Marcar onboarding como concluído</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 8 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  button: { marginTop: 12, padding: 14, borderRadius: 12, backgroundColor: '#111', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' }
});

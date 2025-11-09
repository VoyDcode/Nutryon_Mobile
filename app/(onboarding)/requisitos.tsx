import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import {
    calcularRequisitos, getAltura, getAtividade, getGenero, getIdade, getObjetivo, getPeso,
    Requisitos,
    saveRequisitos, setOnboardingDone,
} from '../../libs/storage/onboarding';

export default function RequisitosScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [req, setReq] = useState<Requisitos | null>(null);

  useEffect(() => {
  (async () => {
    try {
      const [idade, genero, altura, peso, atividade, objetivo] = await Promise.all([
        getIdade(), getGenero(), getAltura(), getPeso(), getAtividade(), getObjetivo()
      ]);

      if (idade == null || !genero || altura == null || peso == null || !atividade || !objetivo) {
        // 🔥 pare de carregar ANTES de redirecionar
        setLoading(false);                          // <-- adicione isto
        Alert.alert('Dados incompletos', 'Voltando para a primeira etapa.');
        router.replace('/(onboarding)/idade');
        return;
    }

      const r = calcularRequisitos(idade, genero, altura, peso, atividade, objetivo);
      setReq(r);
      setLoading(false);
    } catch (e) {
      // Em caso de erro inesperado, também libera o loading
      setLoading(false);
      Alert.alert('Erro', 'Falha ao calcular. Voltando para o início.');
      router.replace('/(onboarding)/idade');
    }
    })();
    }, [router]);

  if (loading || !req) {
    return (
      <View style={[styles.container, { alignItems: 'center' }]}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Calculando…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Requisitos calóricos</Text>

      <View style={styles.card}>
        <Text style={styles.row}><Text style={styles.label}>Basal (BMR):</Text> {req.bmr.toLocaleString('pt-BR')} kcal</Text>
        <Text style={styles.row}><Text style={styles.label}>Manutenção (TDEE):</Text> {req.tdee.toLocaleString('pt-BR')} kcal</Text>
        <Text style={styles.row}><Text style={styles.label}>Alvo diário:</Text> {req.alvoCal.toLocaleString('pt-BR')} kcal</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Distribuição de macros (dia)</Text>
        <Text style={styles.row}><Text style={styles.label}>Proteínas:</Text> {req.macros.protein_g} g</Text>
        <Text style={styles.row}><Text style={styles.label}>Gorduras:</Text> {req.macros.fat_g} g</Text>
        <Text style={styles.row}><Text style={styles.label}>Carboidratos:</Text> {req.macros.carbs_g} g</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={async () => {
          await saveRequisitos(req);
          await setOnboardingDone(true);
          router.replace('/(tabs)');
        }}
      >
        <Text style={styles.buttonText}>Salvar & concluir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 14, gap: 6 },
  row: { fontSize: 16 },
  label: { fontWeight: '600' },
  button: { marginTop: 8, padding: 16, borderRadius: 12, alignItems: 'center', backgroundColor: '#111' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

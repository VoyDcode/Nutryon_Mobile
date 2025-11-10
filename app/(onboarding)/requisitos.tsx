// app/(onboarding)/requisitos.tsx
import { useEffect, useState } from 'react';
import Screen from '../../components/ui/Screen';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ProgressDots from '../../components/ui/ProgressDots';
import { View, Text, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography as T } from '../../libs/ui/theme';
import { useRouter } from 'expo-router';
import {
  calcularRequisitos, getAltura, getAtividade, getGenero, getIdade, getObjetivo, getPeso,
  saveRequisitos, setOnboardingDone, Requisitos,
} from '../../libs/storage/onboarding';

export default function RequisitosScreen() { // ✅ default export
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
          setLoading(false);
          Alert.alert('Dados incompletos', 'Voltando para a primeira etapa.');
          router.replace('/(onboarding)/idade');
          return;
        }
        const r = calcularRequisitos(idade, genero, altura, peso, atividade, objetivo);
        setReq(r);
      } catch {
        // em caso de erro inesperado, libera loading e volta
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  if (loading || !req) {
    return (
      <Screen>
        <ProgressDots total={7} active={7} />
        <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, gap: 8 }}>
          <ActivityIndicator />
          <Text style={T.body}>Calculando…</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ProgressDots total={7} active={7} />
      <Text style={T.title}>Requisitos calóricos</Text>

      <View style={styles.card}>
        <Text style={styles.row}><Text style={styles.label}>Basal (BMR): </Text>{req.bmr.toLocaleString('pt-BR')} kcal</Text>
        <Text style={styles.row}><Text style={styles.label}>Manutenção (TDEE): </Text>{req.tdee.toLocaleString('pt-BR')} kcal</Text>
        <Text style={styles.row}><Text style={styles.label}>Alvo diário: </Text>{req.alvoCal.toLocaleString('pt-BR')} kcal</Text>
      </View>

      <View style={styles.card}>
        <Text style={[T.subtitle, { marginBottom: 6, color: colors.text }]}>Macros por dia</Text>
        <Text style={styles.row}><Text style={styles.label}>Proteínas: </Text>{req.macros.protein_g} g</Text>
        <Text style={styles.row}><Text style={styles.label}>Gorduras: </Text>{req.macros.fat_g} g</Text>
        <Text style={styles.row}><Text style={styles.label}>Carboidratos: </Text>{req.macros.carbs_g} g</Text>
      </View>

      <PrimaryButton title="Salvar & concluir" onPress={async () => {
        await saveRequisitos(req);
        await setOnboardingDone(true);
        router.replace('/(tabs)');
      }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.lg, gap: 6,
  },
  row: { ...T.body },
  label: { fontWeight: '600', color: colors.text },
});

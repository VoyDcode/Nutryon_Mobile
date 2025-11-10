import { useEffect, useMemo, useState } from 'react';
import Screen from '../../components/ui/Screen';
import Card from '../../components/ui/Card';
import PrimaryButton from '../../components/ui/PrimaryButton';
import ProgressBar from '../../components/ui/ProgressBar';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { colors, spacing, typography as T } from '../../libs/ui/theme';
import { useRouter } from 'expo-router';
import {
  getRequisitos, calcularRequisitos, getIdade, getGenero, getAltura, getPeso,
  getAtividade, getObjetivo, Requisitos, ONB_KEYS
} from '../../libs/storage/onboarding';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeTab() {
  const router = useRouter();

  const [req, setReq] = useState<Requisitos | null>(null);
  const [consumido, setConsumido] = useState(0); // por enquanto 0 — depois integramos com refeições

  // carrega requisitos; se não houver, calcula a partir dos dados do onboarding
  useEffect(() => {
    (async () => {
      const r = await getRequisitos();
      if (r) { setReq(r); return; }

      const [idade, genero, altura, peso, atividade, objetivo] = await Promise.all([
        getIdade(), getGenero(), getAltura(), getPeso(), getAtividade(), getObjetivo()
      ]);
      if (idade == null || !genero || altura == null || peso == null || !atividade || !objetivo) {
        Alert.alert('Complete o cadastro', 'Vamos voltar ao onboarding.');
        router.replace('/(onboarding)/idade');
        return;
      }
      setReq(calcularRequisitos(idade, genero, altura, peso, atividade, objetivo));
    })();
  }, [router]);

  const restante = useMemo(() => {
    return req ? Math.max(0, Math.round(req.alvoCal - consumido)) : 0;
  }, [req, consumido]);

  if (!req) return <Screen><Text style={T.body}>Carregando…</Text></Screen>;

  return (
    <Screen>
      {/* Cabeçalho */}
      <Text style={[T.title, { marginBottom: 4 }]}>Hoje</Text>
      <Text style={T.subtitle}>Acompanhe suas metas do dia</Text>

      {/* Card de calorias */}
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md }}>
          <View>
            <Text style={[T.label, { color: colors.textMuted }]}>Meta diária</Text>
            <Text style={[T.title, { marginTop: 2 }]}>{req.alvoCal.toLocaleString('pt-BR')} kcal</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[T.label, { color: colors.textMuted }]}>Consumido</Text>
            <Text style={[T.body, { fontWeight: '700' }]}>{consumido.toLocaleString('pt-BR')} kcal</Text>
          </View>
        </View>

        <ProgressBar value={consumido} max={req.alvoCal} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
          <Text style={T.label}>Restante</Text>
          <Text style={[T.body, { fontWeight: '600' }]}>{restante.toLocaleString('pt-BR')} kcal</Text>
        </View>
      </Card>

      {/* Macros */}
      <Text style={[T.subtitle, { color: colors.text, marginTop: 8 }]}>Macros do dia</Text>
      <View style={styles.macrosRow}>
        <View style={styles.macroItem}>
          <Text style={styles.macroTitle}>Proteínas</Text>
          <Text style={styles.macroVal}>{req.macros.protein_g} g</Text>
        </View>
        <View style={styles.macroItem}>
          <Text style={styles.macroTitle}>Gorduras</Text>
          <Text style={styles.macroVal}>{req.macros.fat_g} g</Text>
        </View>
        <View style={styles.macroItem}>
          <Text style={styles.macroTitle}>Carbos</Text>
          <Text style={styles.macroVal}>{req.macros.carbs_g} g</Text>
        </View>
      </View>

      {/* CTA adicionar prato */}
      <PrimaryButton
        title="Adicionar prato"
        onPress={() => router.push('/(tabs)/add')}
        style={{ marginTop: spacing.lg }}
      />

      {/* Ferramentas de dev – pode remover depois */}
      <View style={{ gap: 8, marginTop: spacing.lg }}>
        <PrimaryButton
          title="Resetar onboarding"
          onPress={async () => {
            await AsyncStorage.multiRemove(Object.values(ONB_KEYS));
            router.replace('/(onboarding)/idade');
          }}
          style={{ backgroundColor: '#2c2c2c' }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  macrosRow: {
    flexDirection: 'row',
    gap: 10,
  },
  macroItem: {
    flex: 1,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: spacing.lg,
    alignItems: 'center',
  },
  macroTitle: { ...T.label, color: '#cfcfcf' },
  macroVal: { ...T.body, fontWeight: '700' },
});

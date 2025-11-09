import AsyncStorage from '@react-native-async-storage/async-storage';

export type Genero = 'M' | 'F' | 'N';
export type ActivityLevel = 'sedentario' | 'leve' | 'moderado' | 'intenso' | 'muito_intenso';
export type Objetivo = 'perder' | 'manter' | 'ganhar';

export const ONB_KEYS = {
  idade: 'onb:idade',
  genero: 'onb:genero',
  altura: 'onb:altura_cm',
  peso:   'onb:peso_kg',
  atividade: 'onb:atividade',
  objetivo:  'onb:objetivo',
  requisitos: 'onb:requisitos', // JSON
  done:   'onb:done',
} as const;

/* -------------------- idade -------------------- */
export async function saveIdade(valor: number) {
  await AsyncStorage.setItem(ONB_KEYS.idade, String(valor));
}
export async function getIdade(): Promise<number | null> {
  const v = await AsyncStorage.getItem(ONB_KEYS.idade);
  return v ? Number(v) : null;
}

/* -------------------- gênero -------------------- */
export async function saveGenero(g: Genero) {
  await AsyncStorage.setItem(ONB_KEYS.genero, g);
}
export async function getGenero(): Promise<Genero | null> {
  const v = await AsyncStorage.getItem(ONB_KEYS.genero);
  return (v === 'M' || v === 'F' || v === 'N') ? v : null;
}

/* -------------------- altura (cm) -------------------- */
export async function saveAltura(cm: number) {
  await AsyncStorage.setItem(ONB_KEYS.altura, String(Math.round(cm)));
}
export async function getAltura(): Promise<number | null> {
  const v = await AsyncStorage.getItem(ONB_KEYS.altura);
  return v ? Number(v) : null;
}

/* -------------------- peso (kg, 2 casas) -------------------- */
export async function savePeso(kg: number) {
  const fixed = Number.isFinite(kg) ? Number(kg.toFixed(2)) : kg;
  await AsyncStorage.setItem(ONB_KEYS.peso, String(fixed));
}
export async function getPeso(): Promise<number | null> {
  const v = await AsyncStorage.getItem(ONB_KEYS.peso);
  return v ? Number(v) : null;
}

/* -------------------- atividade -------------------- */
export const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  sedentario: 1.2,
  leve: 1.375,
  moderado: 1.55,
  intenso: 1.725,
  muito_intenso: 1.9,
};
export async function saveAtividade(a: ActivityLevel) {
  await AsyncStorage.setItem(ONB_KEYS.atividade, a);
}
export async function getAtividade(): Promise<ActivityLevel | null> {
  const v = await AsyncStorage.getItem(ONB_KEYS.atividade);
  if (!v) return null;
  return (Object.keys(ACTIVITY_FACTORS) as ActivityLevel[]).includes(v as ActivityLevel) ? (v as ActivityLevel) : null;
}

/* -------------------- objetivo -------------------- */
export async function saveObjetivo(o: Objetivo) {
  await AsyncStorage.setItem(ONB_KEYS.objetivo, o);
}
export async function getObjetivo(): Promise<Objetivo | null> {
  const v = await AsyncStorage.getItem(ONB_KEYS.objetivo);
  return (v === 'perder' || v === 'manter' || v === 'ganhar') ? v : null;
}

/* -------------------- requisitos (cálculo + persistir) -------------------- */
export type Requisitos = {
  bmr: number;      // basal
  tdee: number;     // manutenção
  alvoCal: number;  // após objetivo
  macros: { protein_g: number; fat_g: number; carbs_g: number };
};

const round = (n: number, d = 0) => Number(n.toFixed(d));

export function calcularRequisitos(
  idade: number,
  genero: Genero,
  altura_cm: number,
  peso_kg: number,
  atividade: ActivityLevel,
  objetivo: Objetivo
): Requisitos {
  // Mifflin-St Jeor
  const base = 10 * peso_kg + 6.25 * altura_cm - 5 * idade;
  const generoOffset = genero === 'M' ? 5 : genero === 'F' ? -161 : -78; // 'N' ~ média
  const bmr = base + generoOffset;

  const tdee = bmr * ACTIVITY_FACTORS[atividade];

  const mult = objetivo === 'perder' ? 0.85 : objetivo === 'ganhar' ? 1.15 : 1.0;
  const alvoCal = tdee * mult;

  // macros simples: prot 1.8 g/kg | gordura 0.8 g/kg | resto em carb
  const protein_g = round(1.8 * peso_kg, 0);
  const fat_g = round(0.8 * peso_kg, 0);
  const kcal_prot = protein_g * 4;
  const kcal_fat = fat_g * 9;
  const kcal_rest = Math.max(0, alvoCal - kcal_prot - kcal_fat);
  const carbs_g = round(kcal_rest / 4, 0);

  return {
    bmr: round(bmr, 0),
    tdee: round(tdee, 0),
    alvoCal: round(alvoCal, 0),
    macros: { protein_g, fat_g, carbs_g },
  };
}

export async function saveRequisitos(r: Requisitos) {
  await AsyncStorage.setItem(ONB_KEYS.requisitos, JSON.stringify(r));
}
export async function getRequisitos(): Promise<Requisitos | null> {
  const v = await AsyncStorage.getItem(ONB_KEYS.requisitos);
  return v ? (JSON.parse(v) as Requisitos) : null;
}

/* -------------------- conclusão -------------------- */
export async function setOnboardingDone(done: boolean) {
  await AsyncStorage.setItem(ONB_KEYS.done, done ? '1' : '0');
}
export async function isOnboardingDone(): Promise<boolean> {
  const v = await AsyncStorage.getItem(ONB_KEYS.done);
  return v === '1';
}

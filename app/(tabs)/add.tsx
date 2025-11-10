import { useRouter } from 'expo-router';
import { Text } from 'react-native';
import Card from '../../components/ui/Card';
import PrimaryButton from '../../components/ui/PrimaryButton';
import Screen from '../../components/ui/Screen';
import { typography as T } from '../../libs/ui/theme';

export default function AddPratoScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Text style={T.title}>Adicionar prato</Text>
      <Card>
        <Text style={T.body}>Aqui vamos cadastrar os ingredientes e quantidades.</Text>
      </Card>
      <PrimaryButton title="Voltar" onPress={() => router.back()} />
    </Screen>
  );
}

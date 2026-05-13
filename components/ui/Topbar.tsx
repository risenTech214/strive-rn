import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  title: string;
  onBack?: () => void;
};

export function Topbar({ title, onBack }: Props) {
  const router = useRouter();
  return (
    <SafeAreaView edges={['top']} className="bg-bg">
      <View className="flex-row items-center px-4 pb-3 pt-1">
        <TouchableOpacity
          onPress={onBack ?? (() => router.back())}
          className="mr-3"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <FontAwesome name="chevron-left" size={20} color="#1C2B35" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-navy">{title}</Text>
      </View>
    </SafeAreaView>
  );
}

import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-bg items-center justify-center">
      <Text className="text-navy text-5xl font-black tracking-tight">Strive</Text>
      <Text className="text-muted text-sm mt-2 tracking-widest uppercase">Wellness. Nearby.</Text>
    </View>
  );
}

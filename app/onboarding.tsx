import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    emoji: '🧘',
    title: 'Find vouched-for wellness pros near you',
    body: 'Every pro on Strive is vetted, background-checked, and reviewed by real clients.',
  },
  {
    id: '2',
    emoji: '📅',
    title: 'Match, message, and book in-person sessions',
    body: 'Send a match request, chat directly, and book a time that works for you.',
  },
  {
    id: '3',
    emoji: '📈',
    title: 'Track your progress. Build your practice.',
    body: 'Watch your streaks grow and sessions stack up as your wellness journey unfolds.',
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const flatRef = useRef<FlatList>(null);

  function next() {
    if (index < SLIDES.length - 1) {
      flatRef.current?.scrollToIndex({ index: index + 1 });
      setIndex(index + 1);
    } else {
      router.replace('/(tabs)/feed');
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-bg">
      <FlatList
        ref={flatRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ width }} className="flex-1 items-center justify-center px-8">
            <Text style={{ fontSize: 72 }}>{item.emoji}</Text>
            <Text className="text-navy text-3xl font-black text-center mt-6 leading-tight">
              {item.title}
            </Text>
            <Text className="text-muted text-base text-center mt-4 leading-6">
              {item.body}
            </Text>
          </View>
        )}
      />

      {/* Progress dots */}
      <View className="flex-row justify-center gap-2 mb-6">
        {SLIDES.map((_, i) => (
          <View
            key={i}
            className={`rounded-full ${i === index ? 'bg-navy w-5 h-2' : 'bg-border w-2 h-2'}`}
          />
        ))}
      </View>

      {/* CTA */}
      <View className="px-6 pb-10">
        <TouchableOpacity
          onPress={next}
          className="bg-navy rounded-2xl py-4 items-center"
        >
          <Text className="text-white font-bold text-base">
            {index === SLIDES.length - 1 ? 'Get started' : 'Continue'}
          </Text>
        </TouchableOpacity>
        {index === SLIDES.length - 1 && (
          <TouchableOpacity onPress={() => router.replace('/signin')} className="mt-4 items-center">
            <Text className="text-muted text-sm">Already have an account? Sign in</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

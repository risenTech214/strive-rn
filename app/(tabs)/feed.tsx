import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Dimensions,
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PROS, Pro } from '@/lib/mockData';

const { width } = Dimensions.get('window');
const CHIPS = ['All', 'Yoga', 'Strength', 'Pilates', 'Recovery', 'Outdoor'];

function HeroCard({ pro, onPress }: { pro: Pro; onPress: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPress}
      style={{ width: width - 32 }}
      className="mr-3 rounded-3xl overflow-hidden bg-surface"
    >
      <Image
        source={{ uri: pro.photos[0] }}
        style={{ width: width - 32, height: 220 }}
        contentFit="cover"
      />
      <View className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
        <Text className="text-white font-bold text-lg">{pro.name}</Text>
        <View className="flex-row items-center gap-2 mt-1">
          <Text className="text-white/80 text-xs">{pro.disciplines[0]}</Text>
          <Text className="text-white/60 text-xs">·</Text>
          <FontAwesome name="star" size={10} color="#FCD34D" />
          <Text className="text-white/80 text-xs">{pro.avg_rating}</Text>
          <Text className="text-white/60 text-xs">·</Text>
          <Text className="text-white/80 text-xs">{pro.distance_mi} mi</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function ProRow({ pro, onPress }: { pro: Pro; onPress: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      className="flex-row items-center bg-surface rounded-2xl p-3 mb-3 mx-5"
      style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 }}
    >
      <Image
        source={{ uri: pro.photos[0] }}
        style={{ width: 56, height: 56, borderRadius: 16 }}
        contentFit="cover"
      />
      <View className="flex-1 ml-3">
        <Text className="text-navy font-bold text-base">{pro.name}</Text>
        <Text className="text-muted text-xs mt-0.5">{pro.disciplines[0]} · {pro.neighborhood}</Text>
        <View className="flex-row items-center gap-1 mt-1">
          <FontAwesome name="star" size={10} color="#F59E0B" />
          <Text className="text-navy text-xs font-semibold">{pro.avg_rating}</Text>
          <Text className="text-muted text-xs">({pro.total_reviews})</Text>
        </View>
      </View>
      <View className="items-end">
        <Text className="text-navy font-bold text-sm">${pro.rate}</Text>
        <Text className="text-muted text-xs">/session</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function FeedScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? PROS
    : PROS.filter((p) => p.disciplines.some((d) => d === filter));

  const featured = PROS.slice(0, 3);

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right']}>
      {/* Sticky header */}
      <View className="px-5 pt-2 pb-3 bg-bg">
        <Text className="text-xs font-bold text-sage tracking-widest uppercase mb-2">Discover</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {CHIPS.map((chip) => (
            <TouchableOpacity
              key={chip}
              onPress={() => setFilter(chip)}
              className={`px-4 py-1.5 rounded-full border ${
                filter === chip
                  ? 'bg-navy border-navy'
                  : 'bg-surface border-border'
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  filter === chip ? 'text-white' : 'text-navy'
                }`}
              >
                {chip}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {/* Hero carousel */}
        <ScrollView
          horizontal
          pagingEnabled={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8, gap: 0 }}
          decelerationRate="fast"
          snapToInterval={width - 32 + 12}
          snapToAlignment="start"
        >
          {featured.map((pro) => (
            <HeroCard
              key={pro.id}
              pro={pro}
              onPress={() => router.push(`/p/${pro.id}`)}
            />
          ))}
        </ScrollView>

        {/* Near you */}
        <View className="px-5 pt-2 pb-3">
          <Text className="text-navy text-xl font-black">Near you</Text>
          <Text className="text-muted text-sm mt-0.5">Vouched-for pros within a short ride.</Text>
        </View>

        {filtered.map((pro) => (
          <ProRow
            key={pro.id}
            pro={pro}
            onPress={() => router.push(`/p/${pro.id}`)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SESSIONS } from '@/lib/mockData';

const STATUS_COLORS: Record<string, string> = {
  requested: '#F59E0B',
  confirmed: '#6B8F71',
  completed: '#8A9BA8',
  cancelled: '#D95B5B',
};

const STATUS_LABELS: Record<string, string> = {
  requested: 'Requested',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export default function SessionsScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcoming = SESSIONS.filter(
    (s) => s.status === 'requested' || s.status === 'confirmed',
  );
  const past = SESSIONS.filter(
    (s) => s.status === 'completed' || s.status === 'cancelled',
  );
  const data = tab === 'upcoming' ? upcoming : past;

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right']}>
      <View className="px-5 pt-2 pb-3">
        <Text className="text-2xl font-black text-navy mb-4">Sessions</Text>
        <View className="flex-row bg-surface border border-border rounded-2xl p-1 gap-1">
          {(['upcoming', 'past'] as const).map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setTab(t)}
              className={`flex-1 py-2 rounded-xl items-center ${tab === t ? 'bg-navy' : ''}`}
            >
              <Text className={`text-sm font-bold capitalize ${tab === t ? 'text-white' : 'text-muted'}`}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24, paddingHorizontal: 20 }}
        ItemSeparatorComponent={() => <View className="h-3" />}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push(`/sessions/${item.id}`)}
            className="bg-surface rounded-2xl p-4"
            style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 }}
          >
            <View className="flex-row items-center justify-between mb-3">
              <View
                className="px-2.5 py-1 rounded-full"
                style={{ backgroundColor: STATUS_COLORS[item.status] + '20' }}
              >
                <Text
                  className="text-xs font-bold"
                  style={{ color: STATUS_COLORS[item.status] }}
                >
                  {STATUS_LABELS[item.status]}
                </Text>
              </View>
              <Text className="text-muted text-xs">{item.datetime}</Text>
            </View>

            <View className="flex-row items-center gap-3">
              <Image
                source={{ uri: item.proAvatar }}
                style={{ width: 44, height: 44, borderRadius: 14 }}
                contentFit="cover"
              />
              <View className="flex-1">
                <Text className="text-navy font-bold">{item.proName}</Text>
                <Text className="text-muted text-sm mt-0.5">{item.discipline} · {item.location}</Text>
              </View>
              <FontAwesome name="chevron-right" size={12} color="#BEB2A2" />
            </View>

            {item.status === 'completed' && !item.reviewed && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation?.();
                  router.push(`/reviews/write/${item.id}`);
                }}
                className="mt-3 border border-sage rounded-xl py-2 items-center"
              >
                <Text className="text-sage font-semibold text-sm">Leave a review</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View className="items-center py-16">
            <Text className="text-muted text-base">
              {tab === 'upcoming' ? 'No upcoming sessions' : 'No past sessions'}
            </Text>
            {tab === 'upcoming' && (
              <Text className="text-muted text-sm mt-1">Book a session to get started</Text>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
}

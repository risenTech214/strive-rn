import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CURRENT_USER } from '@/lib/mockData';

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <View className="flex-1 bg-surface rounded-2xl p-4 items-center"
      style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 }}
    >
      <Text className="text-navy text-2xl font-black">{value}</Text>
      <Text className="text-muted text-xs mt-1 text-center">{label}</Text>
    </View>
  );
}

export default function MeScreen() {
  const router = useRouter();
  const user = CURRENT_USER;

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <View className="px-5 pt-2">
          <Text className="text-2xl font-black text-navy mb-4">Me</Text>

          {/* User card */}
          <View className="bg-surface rounded-3xl p-5 mb-4"
            style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 12, shadowOffset: { width: 0, height: 3 }, elevation: 3 }}
          >
            <View className="flex-row items-center gap-4">
              <Image
                source={{ uri: user.avatar }}
                style={{ width: 64, height: 64, borderRadius: 20 }}
                contentFit="cover"
              />
              <View className="flex-1">
                <Text className="text-navy text-xl font-black">{user.name}</Text>
                <View className="flex-row items-center gap-1 mt-1">
                  <FontAwesome name="map-marker" size={12} color="#BEB2A2" />
                  <Text className="text-muted text-sm">{user.neighborhood}</Text>
                </View>
                <Text className="text-muted text-xs mt-1">Member since {user.memberSince}</Text>
              </View>
            </View>

            {/* Goals chips */}
            <View className="flex-row flex-wrap gap-2 mt-4">
              {user.goals.map((g) => (
                <View key={g} className="bg-cream rounded-full px-3 py-1">
                  <Text className="text-navy text-xs font-semibold">{g}</Text>
                </View>
              ))}
              {user.disciplines.map((d) => (
                <View key={d} className="border border-border rounded-full px-3 py-1">
                  <Text className="text-navy text-xs font-semibold">{d}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Stats */}
          <View className="flex-row gap-3 mb-4">
            <StatCard label="Sessions" value={user.sessionsCount} />
            <StatCard label="Streak 🔥" value={`${user.streak}d`} />
            <StatCard label="Budget" value={`$${user.budget}`} />
          </View>

          {/* Matches */}
          <View className="bg-surface rounded-3xl p-4 mb-4"
            style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 }}
          >
            <Text className="text-navy font-bold mb-3">Your Matches</Text>
            {[
              { name: 'Sofia Martinez', status: 'Matched' },
              { name: 'Marcus Johnson', status: 'Matched' },
              { name: 'Priya Nair', status: 'Session booked' },
            ].map((match) => (
              <View key={match.name} className="flex-row items-center justify-between py-2 border-b border-border last:border-0">
                <Text className="text-navy font-semibold">{match.name}</Text>
                <View className="bg-cream rounded-full px-2.5 py-1">
                  <Text className="text-sage text-xs font-bold">{match.status}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Actions */}
          <TouchableOpacity
            onPress={() => router.push('/settings')}
            className="bg-surface border border-border rounded-2xl py-4 items-center mb-3"
          >
            <Text className="text-navy font-semibold">Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(tabs)/feed')}
            className="bg-navy rounded-2xl py-4 items-center"
          >
            <Text className="text-white font-bold">Book a session</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

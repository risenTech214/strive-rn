import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PROS } from '@/lib/mockData';
import { Topbar } from '@/components/ui/Topbar';

export default function BookScreen() {
  const { proId } = useLocalSearchParams<{ proId: string }>();
  const router = useRouter();
  const [notes, setNotes] = useState('');
  const [booked, setBooked] = useState(false);

  const pro = PROS.find((p) => p.id === proId) ?? PROS[0];

  if (booked) {
    return (
      <View className="flex-1 bg-bg items-center justify-center px-8">
        <Text style={{ fontSize: 64 }}>🎉</Text>
        <Text className="text-navy text-2xl font-black text-center mt-4">Session requested!</Text>
        <Text className="text-muted text-base text-center mt-2 leading-6">
          {pro.name} will confirm your session shortly.
        </Text>
        <TouchableOpacity
          onPress={() => router.replace('/(tabs)/sessions')}
          className="mt-8 bg-navy rounded-2xl py-4 px-8 items-center"
        >
          <Text className="text-white font-bold">View sessions</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-bg">
      <Topbar title="Book session" />
      <SafeAreaView edges={['left', 'right', 'bottom']} className="flex-1">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 20, gap: 16 }}
        >
          <View className="bg-surface rounded-3xl p-4 flex-row items-center gap-4"
            style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}
          >
            <Image
              source={{ uri: pro.photos[0] }}
              style={{ width: 56, height: 56, borderRadius: 18 }}
              contentFit="cover"
            />
            <View className="flex-1">
              <Text className="text-navy font-bold text-lg">{pro.name}</Text>
              <Text className="text-muted text-sm">{pro.disciplines[0]} · ${pro.rate}/session</Text>
              <Text className="text-sage text-xs mt-1 font-semibold">Next: {pro.availability.split(',')[0]}</Text>
            </View>
          </View>

          <View className="bg-cream rounded-2xl p-4 flex-row gap-3">
            <FontAwesome name="info-circle" size={16} color="#6B8F71" style={{ marginTop: 2 }} />
            <Text className="flex-1 text-navy text-sm leading-5">
              This is a demo booking flow. In the real app, you'd select a time slot and pay via Stripe.
            </Text>
          </View>

          <View>
            <Text className="text-navy font-semibold mb-2">Notes for {pro.name.split(' ')[0]}</Text>
            <TextInput
              className="bg-surface border border-border rounded-2xl px-4 py-3 text-navy text-sm"
              placeholder="Any injuries, goals, or preferences..."
              placeholderTextColor="#BEB2A2"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={notes}
              onChangeText={setNotes}
              style={{ minHeight: 100 }}
            />
          </View>

          <TouchableOpacity
            onPress={() => setBooked(true)}
            className="bg-navy rounded-2xl py-4 items-center"
          >
            <Text className="text-white font-bold">Book session (demo)</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

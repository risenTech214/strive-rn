import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SESSIONS } from '@/lib/mockData';
import { Topbar } from '@/components/ui/Topbar';

const STATUS_COLORS: Record<string, string> = {
  requested: '#F59E0B',
  confirmed: '#6B8F71',
  completed: '#8A9BA8',
  cancelled: '#D95B5B',
};

export default function SessionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [showCancel, setShowCancel] = useState(false);

  const session = SESSIONS.find((s) => s.id === id) ?? SESSIONS[0];

  return (
    <View className="flex-1 bg-bg">
      <Topbar title="Session" />
      <SafeAreaView edges={['left', 'right', 'bottom']} className="flex-1">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 20, gap: 16 }}
        >
          {/* Status */}
          <View
            className="self-start px-3 py-1.5 rounded-full"
            style={{ backgroundColor: STATUS_COLORS[session.status] + '20' }}
          >
            <Text className="text-sm font-bold capitalize" style={{ color: STATUS_COLORS[session.status] }}>
              {session.status}
            </Text>
          </View>

          {/* Time */}
          <View className="bg-surface rounded-3xl p-6 items-center"
            style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 }}
          >
            <FontAwesome name="calendar" size={24} color="#8A9BA8" />
            <Text className="text-navy text-xl font-black mt-3 text-center">{session.datetime}</Text>
          </View>

          {/* Pro */}
          <View className="bg-surface rounded-3xl p-5 flex-row items-center gap-4"
            style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}
          >
            <Image
              source={{ uri: session.proAvatar }}
              style={{ width: 56, height: 56, borderRadius: 18 }}
              contentFit="cover"
            />
            <View className="flex-1">
              <Text className="text-navy font-bold text-lg">{session.proName}</Text>
              <View className="flex-row items-center gap-1 mt-1">
                <View className="bg-cream rounded-full px-2.5 py-0.5">
                  <Text className="text-navy text-xs font-semibold">{session.discipline}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Location */}
          <View className="bg-surface rounded-3xl p-5 flex-row items-center gap-4"
            style={{ shadowColor: '#1C2B35', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}
          >
            <View className="w-10 h-10 bg-cream rounded-full items-center justify-center">
              <FontAwesome name="map-marker" size={16} color="#1C2B35" />
            </View>
            <View className="flex-1">
              <Text className="text-muted text-xs font-semibold uppercase tracking-wide">Location</Text>
              <Text className="text-navy font-semibold mt-0.5">{session.location}</Text>
            </View>
          </View>

          {/* Actions */}
          {(session.status === 'confirmed' || session.status === 'requested') && (
            <>
              <TouchableOpacity
                onPress={() => router.push('/messages/t1')}
                className="bg-surface border border-border rounded-2xl py-4 items-center flex-row justify-center gap-2"
              >
                <FontAwesome name="comment" size={14} color="#1C2B35" />
                <Text className="text-navy font-semibold">Message {session.proName.split(' ')[0]}</Text>
              </TouchableOpacity>

              <TouchableOpacity className="border border-border rounded-2xl py-4 items-center">
                <Text className="text-navy font-semibold">Reschedule (demo)</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowCancel(true)}
                className="border border-danger/30 rounded-2xl py-4 items-center"
              >
                <Text className="text-danger font-semibold">Cancel session</Text>
              </TouchableOpacity>
            </>
          )}

          {session.status === 'completed' && !session.reviewed && (
            <TouchableOpacity
              onPress={() => router.push(`/reviews/write/${session.id}`)}
              className="bg-navy rounded-2xl py-4 items-center"
            >
              <Text className="text-white font-bold">Leave a review</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </SafeAreaView>

      {/* Cancel confirmation modal */}
      <Modal visible={showCancel} animationType="slide" transparent>
        <View className="flex-1 justify-end bg-black/40">
          <SafeAreaView edges={['bottom']} className="bg-bg rounded-t-3xl p-5">
            <Text className="text-navy text-xl font-black mb-2">Cancel session?</Text>
            <Text className="text-muted text-base mb-6">
              Are you sure you want to cancel your session with {session.proName}?
            </Text>
            <TouchableOpacity
              className="bg-danger rounded-2xl py-4 items-center mb-3"
              onPress={() => setShowCancel(false)}
            >
              <Text className="text-white font-bold">Yes, cancel session</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="border border-border rounded-2xl py-4 items-center"
              onPress={() => setShowCancel(false)}
            >
              <Text className="text-navy font-semibold">Keep session</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
}

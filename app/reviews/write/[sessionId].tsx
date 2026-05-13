import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SESSIONS } from '@/lib/mockData';
import { Topbar } from '@/components/ui/Topbar';

export default function WriteReviewScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const session = SESSIONS.find((s) => s.id === sessionId) ?? SESSIONS[0];

  if (submitted) {
    return (
      <View className="flex-1 bg-bg items-center justify-center px-8">
        <Text style={{ fontSize: 64 }}>⭐</Text>
        <Text className="text-navy text-2xl font-black text-center mt-4">Review submitted!</Text>
        <Text className="text-muted text-base text-center mt-2">
          Thank you for helping the community.
        </Text>
        <TouchableOpacity
          onPress={() => router.replace('/(tabs)/sessions')}
          className="mt-8 bg-navy rounded-2xl py-4 px-8 items-center"
        >
          <Text className="text-white font-bold">Back to sessions</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-bg">
      <Topbar title="Leave a review" />
      <SafeAreaView edges={['left', 'right', 'bottom']} className="flex-1">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 20, gap: 20 }}
        >
          {/* Session info */}
          <View className="bg-surface rounded-2xl p-4"
            style={{ shadowColor: '#1C2B35', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 }}
          >
            <Text className="text-navy font-bold">{session.proName}</Text>
            <Text className="text-muted text-sm mt-0.5">{session.discipline} · {session.datetime}</Text>
          </View>

          {/* Star selector */}
          <View className="items-center">
            <Text className="text-navy font-bold text-lg mb-4">How was your session?</Text>
            <View className="flex-row gap-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => setRating(star)}>
                  <FontAwesome
                    name={star <= rating ? 'star' : 'star-o'}
                    size={40}
                    color={star <= rating ? '#F59E0B' : '#E8E2DA'}
                  />
                </TouchableOpacity>
              ))}
            </View>
            <Text className="text-muted text-sm mt-2">
              {rating === 0 ? 'Tap a star' : rating === 5 ? 'Outstanding!' : rating === 4 ? 'Great!' : rating === 3 ? 'Good' : rating === 2 ? 'Fair' : 'Poor'}
            </Text>
          </View>

          {/* Review text */}
          <View>
            <Text className="text-navy font-semibold mb-2">Tell others about your experience</Text>
            <TextInput
              className="bg-surface border border-border rounded-2xl px-4 py-3 text-navy text-sm"
              placeholder="What did you love? What could be better?"
              placeholderTextColor="#BEB2A2"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              value={text}
              onChangeText={setText}
              style={{ minHeight: 120 }}
            />
          </View>

          <TouchableOpacity
            onPress={() => rating > 0 && setSubmitted(true)}
            className={`rounded-2xl py-4 items-center ${rating > 0 ? 'bg-navy' : 'bg-border'}`}
          >
            <Text className={`font-bold ${rating > 0 ? 'text-white' : 'text-muted'}`}>
              Submit review
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

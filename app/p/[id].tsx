import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PROS, REVIEWS } from '@/lib/mockData';

const { width } = Dimensions.get('window');

export default function ProProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showReviews, setShowReviews] = useState(false);

  const pro = PROS.find((p) => p.id === id) ?? PROS[0];
  const reviews = REVIEWS[pro.id] ?? [];

  return (
    <View className="flex-1 bg-bg">
      {/* Back button over hero */}
      <SafeAreaView edges={['top']} className="absolute top-0 left-0 right-0 z-10">
        <TouchableOpacity
          onPress={() => router.back()}
          className="ml-4 mt-1 w-9 h-9 rounded-full bg-black/40 items-center justify-center"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <FontAwesome name="chevron-left" size={14} color="#FFF" />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Photo carousel */}
        <FlatList
          data={pro.photos}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => String(i)}
          onMomentumScrollEnd={(e) =>
            setPhotoIndex(Math.round(e.nativeEvent.contentOffset.x / width))
          }
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={{ width, height: 300 }} contentFit="cover" />
          )}
          style={{ height: 300 }}
        />

        {/* Photo dots */}
        <View className="flex-row justify-center gap-1.5 mt-3">
          {pro.photos.map((_, i) => (
            <View
              key={i}
              className={`rounded-full ${i === photoIndex ? 'bg-navy w-4 h-2' : 'bg-border w-2 h-2'}`}
            />
          ))}
        </View>

        {/* Info */}
        <View className="px-5 pt-4">
          <Text className="text-navy text-2xl font-black">{pro.name}</Text>

          <View className="flex-row items-center gap-4 mt-2">
            <View className="flex-row items-center gap-1">
              <FontAwesome name="map-marker" size={12} color="#8A9BA8" />
              <Text className="text-muted text-sm">{pro.neighborhood} · {pro.distance_mi} mi</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <FontAwesome name="star" size={12} color="#F59E0B" />
              <Text className="text-navy text-sm font-semibold">{pro.avg_rating}</Text>
              <Text className="text-muted text-sm">({pro.total_reviews})</Text>
            </View>
            <Text className="text-navy font-bold">${pro.rate}/session</Text>
          </View>

          {/* Disciplines */}
          <View className="flex-row flex-wrap gap-2 mt-3">
            {pro.disciplines.map((d) => (
              <View key={d} className="bg-cream rounded-full px-3 py-1">
                <Text className="text-navy text-xs font-semibold">{d}</Text>
              </View>
            ))}
          </View>

          {/* Bio */}
          <Text className="text-navy text-base leading-6 mt-4">{pro.bio}</Text>

          {/* Badges */}
          <View className="flex-row gap-3 mt-4">
            {pro.verified && (
              <View className="flex-row items-center gap-1.5 bg-blue-50 rounded-full px-3 py-1.5">
                <FontAwesome name="check-circle" size={12} color="#3B82F6" />
                <Text className="text-blue-600 text-xs font-semibold">Verified</Text>
              </View>
            )}
            {pro.background_checked && (
              <View className="flex-row items-center gap-1.5 bg-green-50 rounded-full px-3 py-1.5">
                <FontAwesome name="shield" size={12} color="#10B981" />
                <Text className="text-green-600 text-xs font-semibold">Background checked</Text>
              </View>
            )}
          </View>

          {/* Availability */}
          <View className="bg-surface border border-border rounded-2xl p-4 mt-4">
            <Text className="text-navy font-bold mb-1">Availability</Text>
            <Text className="text-muted text-sm">{pro.availability}</Text>
          </View>

          {/* Reviews */}
          {reviews.length > 0 && (
            <View className="mt-4">
              <Text className="text-navy font-bold text-base mb-3">Reviews</Text>
              {reviews.slice(0, 2).map((r, i) => (
                <View key={i} className="bg-surface rounded-2xl p-4 mb-2">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className="text-navy font-semibold">{r.author}</Text>
                    <View className="flex-row gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <FontAwesome
                          key={j}
                          name="star"
                          size={10}
                          color={j < r.rating ? '#F59E0B' : '#E8E2DA'}
                        />
                      ))}
                    </View>
                  </View>
                  <Text className="text-muted text-sm">{r.text}</Text>
                  <Text className="text-muted text-xs mt-1">{r.date}</Text>
                </View>
              ))}
              {reviews.length > 2 && (
                <TouchableOpacity
                  onPress={() => setShowReviews(true)}
                  className="py-2 items-center"
                >
                  <Text className="text-sage font-semibold text-sm">
                    Read all {reviews.length} reviews
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Fixed bottom CTAs */}
      <SafeAreaView
        edges={['bottom']}
        className="bg-bg border-t border-border"
        style={{ paddingTop: 12 }}
      >
        <View className="flex-row gap-3 px-5 pb-2">
          <TouchableOpacity
            onPress={() => router.push(`/messages/t1`)}
            className="flex-1 border border-border rounded-2xl py-3.5 items-center"
          >
            <Text className="text-navy font-bold">Message</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push(`/book/${pro.id}`)}
            className="flex-1 bg-navy rounded-2xl py-3.5 items-center"
          >
            <Text className="text-white font-bold">Book</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Reviews modal */}
      <Modal visible={showReviews} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView className="flex-1 bg-bg" edges={['top']}>
          <View className="flex-row items-center px-5 py-4 border-b border-border">
            <Text className="flex-1 text-navy font-bold text-lg">All Reviews</Text>
            <TouchableOpacity onPress={() => setShowReviews(false)}>
              <FontAwesome name="times" size={18} color="#1C2B35" />
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
            {reviews.map((r, i) => (
              <View key={i} className="bg-surface rounded-2xl p-4">
                <View className="flex-row items-center justify-between mb-1">
                  <Text className="text-navy font-semibold">{r.author}</Text>
                  <View className="flex-row gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <FontAwesome
                        key={j}
                        name="star"
                        size={10}
                        color={j < r.rating ? '#F59E0B' : '#E8E2DA'}
                      />
                    ))}
                  </View>
                </View>
                <Text className="text-muted text-sm">{r.text}</Text>
                <Text className="text-muted text-xs mt-1">{r.date}</Text>
              </View>
            ))}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

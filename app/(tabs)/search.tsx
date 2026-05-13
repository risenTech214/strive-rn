import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DISCIPLINES, PROS } from '@/lib/mockData';

const RECENTS = ['Pilates Brickell', 'Mobility', 'Strength Wynwood'];

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const results = query.trim()
    ? PROS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.disciplines.some((d) => d.toLowerCase().includes(query.toLowerCase())) ||
          p.neighborhood.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right']}>
      {/* Search bar */}
      <View className="px-5 pt-2 pb-3 flex-row items-center gap-3">
        <View className="flex-1 flex-row items-center bg-surface border border-border rounded-2xl px-4 py-2.5 gap-2">
          <FontAwesome name="search" size={14} color="#BEB2A2" />
          <TextInput
            className="flex-1 text-navy text-base"
            placeholder="Search pros, disciplines..."
            placeholderTextColor="#BEB2A2"
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <FontAwesome name="times-circle" size={14} color="#BEB2A2" />
            </TouchableOpacity>
          )}
        </View>
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Text className="text-navy font-semibold">Cancel</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListHeaderComponent={
          query.trim() ? null : (
            <>
              {/* Recent */}
              <View className="px-5 mb-4">
                <Text className="text-navy text-sm font-bold mb-3 uppercase tracking-wide">Recent</Text>
                <View className="flex-row flex-wrap gap-2">
                  {RECENTS.map((r) => (
                    <TouchableOpacity
                      key={r}
                      onPress={() => setQuery(r)}
                      className="bg-surface border border-border rounded-full px-4 py-2"
                    >
                      <Text className="text-navy text-sm">{r}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Disciplines grid */}
              <View className="px-5">
                <Text className="text-navy text-sm font-bold mb-3 uppercase tracking-wide">Disciplines</Text>
                <View className="flex-row flex-wrap gap-2">
                  {DISCIPLINES.map((d) => (
                    <TouchableOpacity
                      key={d}
                      onPress={() => setQuery(d)}
                      className="bg-cream rounded-2xl px-4 py-2.5"
                    >
                      <Text className="text-navy font-semibold text-sm">{d}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </>
          )
        }
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push(`/p/${item.id}`)}
            className="flex-row items-center px-5 py-3 border-b border-border"
          >
            <Image
              source={{ uri: item.photos[0] }}
              style={{ width: 48, height: 48, borderRadius: 14 }}
              contentFit="cover"
            />
            <View className="flex-1 ml-3">
              <Text className="text-navy font-bold">{item.name}</Text>
              <Text className="text-muted text-xs mt-0.5">
                {item.disciplines[0]} · {item.neighborhood}
              </Text>
            </View>
            <View className="flex-row items-center gap-1">
              <FontAwesome name="star" size={10} color="#F59E0B" />
              <Text className="text-navy text-xs font-semibold">{item.avg_rating}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          query.trim() ? (
            <View className="items-center py-12 px-5">
              <Text className="text-muted text-base">No results for "{query}"</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

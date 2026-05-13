import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { THREADS } from '@/lib/mockData';

export default function MessagesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right']}>
      <View className="px-5 pt-2 pb-4">
        <Text className="text-2xl font-black text-navy">Messages</Text>
      </View>

      <FlatList
        data={THREADS}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        ItemSeparatorComponent={() => <View className="h-px bg-border mx-5" />}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push(`/messages/${item.id}`)}
            className="flex-row items-center px-5 py-4"
          >
            <View className="relative">
              <Image
                source={{ uri: item.proAvatar }}
                style={{ width: 52, height: 52, borderRadius: 26 }}
                contentFit="cover"
              />
              {item.unread > 0 && (
                <View className="absolute -top-1 -right-1 bg-sage rounded-full w-5 h-5 items-center justify-center">
                  <Text className="text-white text-xs font-bold">{item.unread}</Text>
                </View>
              )}
            </View>
            <View className="flex-1 ml-3">
              <View className="flex-row items-center justify-between">
                <Text className={`text-base ${item.unread > 0 ? 'font-bold text-navy' : 'font-semibold text-navy'}`}>
                  {item.proName}
                </Text>
                <Text className="text-muted text-xs">{item.lastTime}</Text>
              </View>
              <Text
                className={`text-sm mt-0.5 ${item.unread > 0 ? 'text-navy font-semibold' : 'text-muted'}`}
                numberOfLines={1}
              >
                {item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View className="items-center py-20">
            <Text className="text-muted text-base">No messages yet</Text>
            <Text className="text-muted text-sm mt-1">Match with a pro to start chatting</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

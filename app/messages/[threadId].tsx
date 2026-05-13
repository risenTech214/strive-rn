import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { THREADS, Message } from '@/lib/mockData';

export default function MessageThreadScreen() {
  const { threadId } = useLocalSearchParams<{ threadId: string }>();
  const router = useRouter();
  const thread = THREADS.find((t) => t.id === threadId) ?? THREADS[0];
  const [messages, setMessages] = useState<Message[]>(thread.messages);
  const [text, setText] = useState('');
  const flatRef = useRef<FlatList>(null);

  function send() {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newMsg: Message = {
      id: String(Date.now()),
      text: trimmed,
      fromMe: true,
      timestamp: 'Now',
    };
    setMessages((prev) => [...prev, newMsg]);
    setText('');
    setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100);

    // Simulate reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          text: 'Got it! Talk soon.',
          fromMe: false,
          timestamp: 'Now',
        },
      ]);
      setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1700);
  }

  return (
    <View className="flex-1 bg-bg">
      {/* Topbar */}
      <SafeAreaView edges={['top']} className="bg-bg border-b border-border">
        <View className="flex-row items-center px-4 pb-3 pt-1">
          <TouchableOpacity
            onPress={() => router.back()}
            className="mr-3"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <FontAwesome name="chevron-left" size={20} color="#1C2B35" />
          </TouchableOpacity>
          <Text className="flex-1 text-lg font-bold text-navy">{thread.proName}</Text>
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatRef}
          data={messages}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, gap: 8 }}
          onContentSizeChange={() => flatRef.current?.scrollToEnd({ animated: false })}
          renderItem={({ item }) => (
            <View className={`flex-row ${item.fromMe ? 'justify-end' : 'justify-start'}`}>
              <View
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                  item.fromMe ? 'bg-navy' : 'bg-surface'
                }`}
                style={
                  item.fromMe
                    ? {}
                    : { shadowColor: '#1C2B35', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 }
                }
              >
                <Text className={`text-sm leading-5 ${item.fromMe ? 'text-white' : 'text-navy'}`}>
                  {item.text}
                </Text>
                <Text
                  className={`text-xs mt-1 ${item.fromMe ? 'text-white/60' : 'text-muted'}`}
                >
                  {item.timestamp}
                </Text>
              </View>
            </View>
          )}
        />

        {/* Composer */}
        <SafeAreaView edges={['bottom']} className="bg-bg border-t border-border">
          <View className="flex-row items-end gap-3 px-4 py-3">
            <TextInput
              className="flex-1 bg-surface border border-border rounded-2xl px-4 py-3 text-navy text-sm max-h-28"
              placeholder="Message..."
              placeholderTextColor="#BEB2A2"
              value={text}
              onChangeText={setText}
              multiline
            />
            <TouchableOpacity
              onPress={send}
              disabled={!text.trim()}
              className={`w-10 h-10 rounded-full items-center justify-center ${
                text.trim() ? 'bg-navy' : 'bg-border'
              }`}
            >
              <FontAwesome name="send" size={14} color="#FFF" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}

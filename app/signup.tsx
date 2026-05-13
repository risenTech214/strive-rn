import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function SignUp() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSignUp() {
    router.replace('/(tabs)/feed');
  }

  return (
    <SafeAreaView className="flex-1 bg-bg">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className="flex-1 justify-center px-6">
          <Text className="text-navy text-4xl font-black mb-2">Create account</Text>
          <Text className="text-muted text-base mb-8">Join Strive and find your next pro.</Text>

          <Text className="text-navy text-sm font-semibold mb-1">Full name</Text>
          <TextInput
            className="bg-surface border border-border rounded-2xl px-4 py-3 text-navy text-base mb-4"
            placeholder="Your name"
            placeholderTextColor="#BEB2A2"
            value={name}
            onChangeText={setName}
          />

          <Text className="text-navy text-sm font-semibold mb-1">Email</Text>
          <TextInput
            className="bg-surface border border-border rounded-2xl px-4 py-3 text-navy text-base mb-4"
            placeholder="you@example.com"
            placeholderTextColor="#BEB2A2"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text className="text-navy text-sm font-semibold mb-1">Password</Text>
          <TextInput
            className="bg-surface border border-border rounded-2xl px-4 py-3 text-navy text-base mb-6"
            placeholder="••••••••"
            placeholderTextColor="#BEB2A2"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={handleSignUp}
            className="bg-navy rounded-2xl py-4 items-center mb-4"
          >
            <Text className="text-white font-bold text-base">Create account</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/signin')} className="items-center">
            <Text className="text-muted text-sm">
              Already have an account?{' '}
              <Text className="text-navy font-semibold">Sign in</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

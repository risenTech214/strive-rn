import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CURRENT_USER } from '@/lib/mockData';
import { Topbar } from '@/components/ui/Topbar';

type Appearance = 'system' | 'light' | 'dark';

export default function SettingsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [appearance, setAppearance] = useState<Appearance>('system');

  function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
      <View className="mb-6">
        <Text className="text-muted text-xs font-bold uppercase tracking-widest px-5 mb-2">{title}</Text>
        <View className="bg-surface mx-5 rounded-2xl overflow-hidden"
          style={{ shadowColor: '#1C2B35', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 }}
        >
          {children}
        </View>
      </View>
    );
  }

  function Row({ label, value, last = false }: { label: string; value?: string; last?: boolean }) {
    return (
      <View className={`flex-row items-center justify-between px-4 py-4 ${last ? '' : 'border-b border-border'}`}>
        <Text className="text-navy font-semibold">{label}</Text>
        {value && <Text className="text-muted text-sm">{value}</Text>}
      </View>
    );
  }

  return (
    <View className="flex-1 bg-bg">
      <Topbar title="Settings" />
      <SafeAreaView edges={['left', 'right', 'bottom']} className="flex-1">
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 16, paddingBottom: 40 }}>

          <Section title="Account">
            <Row label="Name" value={CURRENT_USER.name} />
            <Row label="Email" value={CURRENT_USER.email} last />
          </Section>

          <Section title="Notifications">
            <View className="flex-row items-center justify-between px-4 py-4">
              <Text className="text-navy font-semibold">Session reminders</Text>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#E8E2DA', true: '#6B8F71' }}
                thumbColor="#FFF"
              />
            </View>
          </Section>

          <Section title="Appearance">
            {(['system', 'light', 'dark'] as Appearance[]).map((opt, i, arr) => (
              <TouchableOpacity
                key={opt}
                onPress={() => setAppearance(opt)}
                className={`flex-row items-center justify-between px-4 py-4 ${i < arr.length - 1 ? 'border-b border-border' : ''}`}
              >
                <Text className="text-navy font-semibold capitalize">{opt}</Text>
                {appearance === opt && (
                  <FontAwesome name="check" size={14} color="#6B8F71" />
                )}
              </TouchableOpacity>
            ))}
          </Section>

          <Section title="About">
            <Row label="Version" value="1.0.0" />
            <Row label="Terms of Service" last />
          </Section>

          <View className="px-5">
            <TouchableOpacity
              onPress={() => router.replace('/signin')}
              className="border border-danger/40 rounded-2xl py-4 items-center"
            >
              <Text className="text-danger font-bold">Sign out</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

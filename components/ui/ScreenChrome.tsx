import { ReactNode } from 'react';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  scroll?: boolean;
  onRefresh?: () => void;
  refreshing?: boolean;
};

export function ScreenChrome({
  title,
  subtitle,
  children,
  footer,
  scroll = true,
  onRefresh,
  refreshing = false,
}: Props) {
  const body = (
    <View className="flex-1 px-5 pt-2">
      {title ? (
        <View className="mb-4">
          <Text className="text-2xl font-extrabold tracking-tight text-navy">{title}</Text>
          {subtitle ? (
            <Text className="mt-1 text-base leading-6 text-camel">{subtitle}</Text>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top', 'left', 'right']}>
      {scroll ? (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={
            onRefresh ? (
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            ) : undefined
          }
        >
          {body}
        </ScrollView>
      ) : (
        body
      )}
      {footer ? <View className="gap-3 px-5 pb-8 pt-2">{footer}</View> : null}
    </SafeAreaView>
  );
}

import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';

import { colors, fonts } from '@/theme/flint';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.stone400,
        tabBarLabelStyle: { fontFamily: fonts.sansMedium, fontSize: 12 },
        tabBarStyle: { borderTopColor: colors.stone50, backgroundColor: colors.white },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Feather name="home" color={color as string} size={size - 2} /> }}
      />
      <Tabs.Screen
        name="rep"
        options={{ title: 'My team', tabBarIcon: ({ color, size }) => <Feather name="headphones" color={color as string} size={size - 2} /> }}
      />
      <Tabs.Screen
        name="documents"
        options={{ title: 'Documents', tabBarIcon: ({ color, size }) => <Feather name="file-text" color={color as string} size={size - 2} /> }}
      />
      <Tabs.Screen
        name="updates"
        options={{ title: 'Updates', tabBarIcon: ({ color, size }) => <Feather name="bell" color={color as string} size={size - 2} /> }}
      />
      <Tabs.Screen
        name="resources"
        options={{ title: 'Resources', tabBarIcon: ({ color, size }) => <Feather name="book-open" color={color as string} size={size - 2} /> }}
      />
    </Tabs>
  );
}

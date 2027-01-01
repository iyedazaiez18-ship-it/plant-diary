import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { loadTheme } from '@/components/ThemeButton';
import { PlantsProvider } from '@/context/PlantsContext';
import { useColors } from '@/hooks/useColors';

export default function RootLayout() {
  const colors = useColors();

  useEffect(() => {
    loadTheme();
  }, []);

  return (
    <PlantsProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'My plants' }} />
        <Stack.Screen name="add" options={{ title: 'Add a plant' }} />
        <Stack.Screen name="plant/[id]" options={{ title: 'Plant' }} />
      </Stack>
    </PlantsProvider>
  );
}

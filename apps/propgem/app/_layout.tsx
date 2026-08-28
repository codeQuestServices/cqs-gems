import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { PortfolioProvider } from '../src/context/PortfolioContext';
import { ErrorBoundary } from '../src/components/ErrorBoundary';

// Prevent splash screen from auto-hiding before assets and state are mounted
SplashScreen.preventAutoHideAsync().catch(() => {
  /* Safely ignore if called multiple times or on web */
});

export default function RootLayout() {
  useEffect(() => {
    // Hide splash screen safely once root is mounted
    const hideSplash = async () => {
      try {
        await SplashScreen.hideAsync();
      } catch {
        // Fallback for fast reload or web
      }
    };
    hideSplash();
  }, []);

  return (
    <ErrorBoundary>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <PortfolioProvider>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: '#09090B',
              },
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="add-property"
              options={{
                presentation: 'modal',
                headerShown: true,
                title: 'Add New Property',
                headerStyle: { backgroundColor: '#18181B' },
                headerTintColor: '#FAFAFA',
                headerShadowVisible: false,
              }}
            />
          </Stack>
        </PortfolioProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}


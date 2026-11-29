import './global.css';
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { store } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { RootNavigator } from '@/navigation/RootNavigator';
import { queryClient, setupReactQueryFocus } from '@/services/queryClient';
import { setOnUnauthorizedHandler } from '@/services/api/client';

export default function App() {
  useEffect(() => {
    setOnUnauthorizedHandler(() => {
      store.dispatch(logout());
      queryClient.clear();
    });
    return setupReactQueryFocus();
  }, []);

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
          <StatusBar style="dark" />
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </QueryClientProvider>
    </Provider>
  );
}

import { Stack } from 'expo-router';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { store } from '@/store/store';
import { Provider } from 'react-redux';

export const unstable_settings = {
  anchor: '/index', 
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
      <Provider store={store}>
        <Stack>
          <Stack.Screen 
            name="index" 
            options={{ headerShown: false }} 
          />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </Provider>
  );
}

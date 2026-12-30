import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { BookingsProvider } from './context/BookingsContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ToastProvider } from './context/ToastContext';
import BookingScreen from './screens/BookingScreen';
import BookingStatusScreen from './screens/BookingStatusScreen';
import DetailScreen from './screens/DetailScreen';
import HomeScreen from './screens/HomeScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <FavoritesProvider>
      <BookingsProvider>
        <ToastProvider>
          <NavigationContainer>
            <StatusBar style="dark" />
            <Stack.Navigator>
              <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ title: 'Homestay - 0024419362' }}
              />
              <Stack.Screen
                name="Detail"
                component={DetailScreen}
                options={{ title: 'Chi tiết homestay' }}
              />
              <Stack.Screen
                name="Booking"
                component={BookingScreen}
                options={{ title: 'Đặt phòng' }}
              />
              <Stack.Screen
                name="BookingStatus"
                component={BookingStatusScreen}
                options={{ title: 'Tình trạng đặt phòng' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </ToastProvider>
      </BookingsProvider>
    </FavoritesProvider>
  );
}

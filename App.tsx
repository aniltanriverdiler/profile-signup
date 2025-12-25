import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import './global.css';
import SignUpScreen from 'screens/SignUp';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <SignUpScreen />
    </GestureHandlerRootView>
  );
}

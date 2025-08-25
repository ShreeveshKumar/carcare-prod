import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';
import Toast from 'react-native-toast-message';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from '../hooks/useAuth';
import CustomLoader from './custom-loader';
import api from 'lib/axios';
import { connectSocket, initSocket } from './config/socket';
import checkForUpdates from '../hooks/autoUpdate';
import getVersion from '../hooks/buildVersion';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};



export default function RootLayout() {


  const [appReady, setAppReady] = useState(false);
  const [connected, setconnected] = useState(false);



// useEffect(()=>{
//   const checkAuth = async () => {
//       const token = await SecureStorage.getItemAsync("TOKEN_KEY");
//       const user = await AsyncStorage.getItem("USER_KEY");

//       if (!token || !user) {
//         router.replace("/(auth)/login");
//       }
//     };
//     checkAuth();
// })


  useEffect(() => {
    const prepareApp = async () => {
      try {
        // 👇 prevent native splash from hiding automatically
        await SplashScreen.preventAutoHideAsync();


        // app startup logic
        await initSocket();
        connectSocket();
        checkForUpdates();
        getVersion();

        const res = await api.get('/ping');

        if (res.data) {
          // Wait 2 seconds before rendering app
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }
      } catch (e) {
        console.log('Startup Error:', e);
      } finally {
        setAppReady(true); // now react can render
      }
    };


    prepareApp();
  }, []);

  // 👇 Hide splash screen after loader is visible
  useEffect(() => {
    if (appReady) {
      SplashScreen.hideAsync();
    }
  }, [appReady]);

  // 👇 Custom loader until fonts and app are ready
  if (!appReady) {
    return <CustomLoader isVisible={true} />;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider>
        <NavigationThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Slot />
          <Toast />
        </NavigationThemeProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

import { WebView } from 'react-native-webview';
import { Alert, StyleSheet, View } from 'react-native';
import * as SecureStorage from "expo-secure-store";
import { useEffect, useRef, useState } from 'react';
import CustomLoader from '@/custom-loader';
import { SafeAreaView } from 'react-native-safe-area-context';
const SpeakingScreen = () => {
  const [userToken, setUserToken] = useState<string | null>(null);
  const webViewRef = useRef<any>(null);

  useEffect(() => {
    const fetchToken = async () => {
      const token = await SecureStorage.getItemAsync('TOKEN_KEY');
      setUserToken(token);
    };
    fetchToken();
  }, []);

  if (!userToken) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <CustomLoader isVisible={true} />
      </View>
    );
  }



  const handleNavigation = () => {
    //  const 
  }



  return (
    <SafeAreaView style={{ flex: 1 }}>

      <WebView
        ref={webViewRef}
        style={styles.container}
        source={{ uri: `http://192.168.29.146:3000/app/${userToken}` }}
        javaScriptEnabled
        domStorageEnabled
        injectedJavaScript={`
    localStorage.setItem("jwt", "${userToken}");
    true;
  `}
        onNavigationStateChange={(webViewRef) => {

        }}


      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SpeakingScreen;

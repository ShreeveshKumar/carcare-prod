import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { useEffect } from "react";
import HomeScreen from "screens/home/homeScreen";
import MasterclassScreen from "screens/home/masterclass";
import SpeakingScreen from "screens/home/speaking";
import ChatScreen from "components/ChatSCreen";
import LoginScreen from "screens/auth/login";
import SignupScreen from "screens/auth/signup";
import ForgotPasswordScreen from "screens/auth/forgot-password";
import NotFoundScreen from "screens/+not-found";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SettingsScreen from "screens/settings/settingsScreen";
import ChangeEmailScreen from "screens/settings/change-email";
import ChangePasswordScreen from "screens/settings/change-password";
import DeleteAccount from "screens/settings/delete-account";
import PrivacyPolicyScreen from "screens/settings/PrivacyPolicyScreen";
import TermsScreen from "screens/settings/TermsScreen";
import ProfileScreen from "screens/settings/profile";
import getVersion from "hooks/buildVersion";
import checkForUpdates from "hooks/autoUpdate";
import CustomLoader from "screens/custom-loader";
// import api
// import {}
// import connectSo

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const App = () => {
  useEffect(() => {
    const prepareApp = async () => {
      try {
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
  return (
    <SafeAreaView style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
          <Stack.Screen name="Forgot-password" component={ForgotPasswordScreen} />
          <Stack.Screen name="Home" component={UserNavigation} />
          <Stack.Screen name="404" component={NotFoundScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};


const UserNavigation = () => {
  return (
    <Tab.Navigator initialRouteName="User">
      <Tab.Screen name="User" component={HomeScreen} />
      <Tab.Screen name="Class" component={MasterclassScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Speak" component={SpeakingScreen} />
      <Tab.Screen name="404" component={NotFoundScreen} />
      <Tab.Screen name="Gear" component={SettingsNavigation} />
    </Tab.Navigator>
  )
}

const SettingsNavigation = () => {
  return (
    <Tab.Navigator initialRouteName="main">
      <Tab.Screen name="main" component={SettingsScreen} />
      <Tab.Screen name="editUser" component={ProfileScreen} />
      <Tab.Screen name="change-email" component={ChangeEmailScreen} />
      <Tab.Screen name="change-password" component={ChangePasswordScreen} />
      <Tab.Screen name="terms" component={TermsScreen} />
      <Tab.Screen name="privacy" component={PrivacyPolicyScreen} />
    </Tab.Navigator>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  text: {
    color: "black",
    fontSize: 18,
  },
});

export default App;
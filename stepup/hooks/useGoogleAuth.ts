import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import * as AuthSession from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

export const useGoogleAuth = () => {
  const redirectUri = AuthSession.makeRedirectUri({
    useProxy: true, // Needed for Expo Go
    scheme: "stepup" // Only relevant in standalone builds
  });

  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: "442461155225-s9q0uoo1sep3vt4e5dkgrh88sh0qqsuj.apps.googleusercontent.com",
    androidClientId: '442461155225-7qcgf0p8uhqdr8v8lmlhclvue8v1bnil.apps.googleusercontent.com',
    scopes: ['openid', 'profile', 'email'],
    redirectUri
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      console.log('Access Token:', authentication?.accessToken);
    }
  }, [response]);

  return { request, promptAsync };
};

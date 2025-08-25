
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SInfo from 'react-native-sensitive-info';
import api from '../lib/axios';
import {BACKEND_URL} from "@env"; 
import showToast from '@/config/useToast';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

type User = {
  id: string;
  name: string;
  email: string;
};

type ApiResponse = {
  success: boolean;
  code?: string;
  message: string;
  token?: string;
  user?: User;
};

type AuthContextType = {
  isLoading: boolean;
  isSignedIn: boolean;
  user: User | null;
  signIn: (credentials: { email: string; password: string }) => Promise<ApiResponse>;
  signUp: (data: { name: string; email: string; password: string }) => Promise<ApiResponse>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  changePassword: (data: { currentPassword: string; newPassword: string }) => Promise<ApiResponse>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const getToken = async () => {
    const token = await SecureStore.getItemAsync("TOKEN_KEY");
    return token;
  };

  const loadUser = async () => {
    try {
      const [token, userData] = await Promise.all([
        SecureStore.getItemAsync("TOKEN_KEY"),
        AsyncStorage.getItem("USER_KEY"),
      ]);
      console.log(token,userData);
      

      if (!token || !userData){
        router.replace('/login');
        return ;
      }

      if (token && userData){
        setUser(JSON.parse(userData));
        router.replace('/(tabs)');
        return; 
      }

    } catch (error) {
      console.error('Error loading user:', error);
      router.replace('/login');
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (credentials: { email: string; password: string }): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...credentials, role: 'user' }),
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          code: data.code,
          message: data.message || 'Login failed',
        };
      }

      console.log(data);


      await SecureStore.setItemAsync("TOKEN_KEY", data.user.token);
      await AsyncStorage.setItem("USER_KEY", JSON.stringify(data.user));



      setUser(data.user);
      return {
        success: true,
        message: 'Login successful',
        token: data.user.token,
        user: data.user,
      };
    } catch (error) {
      console.error('Sign in error:', error);
      return {
        success: false,
        code: 'SERVER_ERROR',
        message: 'An error occurred while signing in',
      };
    }
  };

  const signUp = async (data: { name: string; email: string; password: string }): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (!response.ok) {
        return {
          success: false,
          code: responseData.code,
          message: responseData.message || 'Registration failed',
        };
      }

      await SecureStore.setItemAsync("TOKEN_KEY", responseData.token);
      await AsyncStorage.setItem("USER_KEY", JSON.stringify(responseData.user));

      setUser(responseData.user);
      return {
        success: true,
        message: 'Account created successfully',
        token: responseData.token,
        user: responseData.user,
      };
    } catch (error) {
      console.error('Sign up error:', error);
      return {
        success: false,
        code: 'SERVER_ERROR',
        message: 'An error occurred while creating your account',
      };
    }
  };

  const signOut = async () => {
    try {
      await Promise.all([
        SecureStore.deleteItemAsync("TOKEN_KEY"),
        AsyncStorage.removeItem("USER_KEY"),
      ]);
      setUser(null);
      router.replace('/login');
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const response = await api.post("/auth/reset-password", email)

      if (!response.ok) throw new Error('Password reset request failed');
    } catch (error) {
      console.error('Reset password error:', error);
      throw error;
    }
  };

  const changePassword = async (data: { currentPassword: string; newPassword: string }): Promise<ApiResponse> => {
    try {
      const token = await getToken();
      const response = await fetch(`${BACKEND_URL}/api/v1/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (!response.ok) {
        return {
          success: false,
          code: responseData.code,
          message: responseData.message || 'Failed to change password',
        };
      }

      return {
        success: true,
        message: 'Password changed successfully',
      };
    } catch (error) {
      console.error('Change password error:', error);
      return {
        success: false,
        code: 'SERVER_ERROR',
        message: 'An error occurred while changing your password',
      };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isLoading,
        isSignedIn: !!user,
        user,
        signIn,
        signUp,
        signOut,
        resetPassword,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

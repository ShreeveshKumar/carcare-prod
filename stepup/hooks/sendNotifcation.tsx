import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";
import { Platform } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("myNotificationChannel", {
      name: "Default Channel",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Failed to get notification permissions!");
      return null;
    }

    try {
      const projectId =
        Constants?.expoConfig?.extra?.eas?.projectId ??
        Constants?.easConfig?.projectId;

      if (!projectId) {
        throw new Error("Project ID not found in app config");
      }

      token = (
        await Notifications.getExpoPushTokenAsync({ projectId })
      ).data;

      console.log("Expo Push Token:", token);
    } catch (e) {
      console.error("Push token error:", e);
      token = null;
    }
  } else {
    alert("Must use physical device for Push Notifications");
  }

  return token;
}

export const sendNotification = async (title: string, body: string, trigger: number ) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger: trigger ? { seconds: trigger, repeats: false } : null,
    });
  } catch (err) {
    console.error("Notification error:", err);
    return err;
  }
};

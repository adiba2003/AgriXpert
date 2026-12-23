import { Alert, Platform } from "react-native";

export const showAlert = (title: string, message?: string) => {
  if (Platform.OS === "web") {
    const text = message ? `${title}\n${message}` : title;
    if (typeof window !== "undefined" && typeof window.alert === "function") {
      window.alert(text);
    } else {
      console.log(text);
    }
    return;
  }
  Alert.alert(title, message);
};

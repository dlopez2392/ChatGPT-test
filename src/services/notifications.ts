import * as Notifications from 'expo-notifications';

export const setupNotifications = async () => {
  await Notifications.requestPermissionsAsync();
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldShowAlert: true,
      shouldSetBadge: false
    })
  });
};

export const scheduleReminder = async (title: string, body: string, date: Date) => {
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: { date }
  });
};

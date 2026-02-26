import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

export async function requestPermissions(): Promise<boolean> {
    if (!Device.isDevice) {
        console.warn("Las notificaciones solo funcionan en dispositivos físicos");
        return false;
    }

    const { status } = await Notifications.requestPermissionsAsync();
    return status === "granted";
}

export async function scheduleNotification(
    title: string,
    date: Date
): Promise<string | null> {
    try {
        const hasPermission = await requestPermissions();
        if (!hasPermission) return null;

        const id = await Notifications.scheduleNotificationAsync({
            content: {
                title: "Recordatorio",
                body: title,
                sound: true,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: date,
            },
        });

        return id;
    } catch (error) {
        console.error("Error al programar notificación:", error);
        return null;
    }
}

export async function cancelNotification(notificationId: string): Promise<void> {
    try {
        await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (error) {
        console.error("Error al cancelar notificación:", error);
    }
}
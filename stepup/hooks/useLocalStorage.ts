import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeInfo = async (key: String, value: any) => {
    try {
        await AsyncStorage.setItem(`${key}`, `${value}`)
    } catch (err) {
        new Error(err as any);
    }
}

export const getInfo = async (key: string) => {
    try {
        return await AsyncStorage.getItem(`${key}`);
    } catch (err) {
        return err
    }
}
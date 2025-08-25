import * as FileSystem from "expo-file-system";
import showToast from "./Showtoast";
import { PermissionsAndroid, Platform } from "react-native"
import { useState } from "react";

const ROOT_DIR = FileSystem.documentDirectory + "Stepup/";

export async function initStorage() {
    const dirInfo = await FileSystem.getInfoAsync(ROOT_DIR);
    if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(ROOT_DIR, { intermediates: true });
    }
    return ROOT_DIR;
}

export async function saveFile(filename: any, data: Date, file: any) {
    await initStorage();
    try {
        if (!filename) {
            await FileSystem.makeDirectoryAsync(ROOT_DIR + `${filename}`, { intermediates: true })
        }
        const filePath = ROOT_DIR + filename + Date.now();
        const { uri } = await FileSystem.downloadAsync(file, filePath);
        return uri;

    } catch (err) {
        showToast("error", `Error saving this file ${err}`)
    }
}
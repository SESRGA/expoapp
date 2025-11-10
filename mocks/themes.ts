import { AppTheme, ThemeMode } from "../types";

// Светлая тема
export const lightTheme: AppTheme = {
    mode: "light",
    colors: {
        primary: "#007AFF",
        secondary: "#5856D6",
        background: "#FFFFFF",
        surface: "#F2F2F7",
        text: "#000000",
        textSecondary: "#6D6D70",
        border: "#C6C6C8",
        error: "#FF3B30",
        success: "#34C759",
        warning: "#FF9500",
    },
};

// Тёмная тема
export const darkTheme: AppTheme = {
    mode: "dark",
    colors: {
        primary: "#0A84FF",
        secondary: "#5E5CE6",
        background: "#000000",
        surface: "#1C1C1E",
        text: "#FFFFFF",
        textSecondary: "#8E8E93",
        border: "#38383A",
        error: "#FF453A",
        success: "#30D158",
        warning: "#FF9F0A",
    },
};

// Функция для получения темы по режиму
export const getTheme = (mode: ThemeMode): AppTheme => {
    return mode === "light" ? lightTheme : darkTheme;
};

// Функция для получения противоположной темы
export const getOppositeTheme = (currentMode: ThemeMode): ThemeMode => {
    return currentMode === "light" ? "dark" : "light";
};

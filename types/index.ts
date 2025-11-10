// Типы для задания React Native разработчика

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    phone?: string;
    createdAt: string;
    isOnline?: boolean;
}

export interface Message {
    id: string;
    chatId: string;
    senderId: string;
    text: string;
    timestamp: string;
    isRead: boolean;
    type: "text" | "image" | "file";
    replyTo?: string;
}

export interface Chat {
    id: string;
    name: string;
    type: "personal" | "group";
    participants: string[]; // массив ID пользователей
    lastMessage?: Message;
    unreadCount: number;
    avatar?: string;
    description?: string; // только для групповых чатов
    messages: Message[];
}

export interface ChatParticipant {
    id: string;
    name: string;
    avatar?: string;
    isOnline?: boolean;
    role?: "admin" | "member"; // только для групповых чатов
}

// Типы для темы приложения
export type ThemeMode = "light" | "dark";

export interface AppTheme {
    mode: ThemeMode;
    colors: {
        primary: string;
        secondary: string;
        background: string;
        surface: string;
        text: string;
        textSecondary: string;
        border: string;
        error: string;
        success: string;
        warning: string;
    };
}

// Типы для навигации
export interface AuthStackParamList {
    Login: undefined;
    Register: undefined;
}

export interface MainStackParamList {
    Profile: undefined;
    Messenger: undefined;
}

export interface ChatStackParamList {
    ChatList: undefined;
    ChatDetail: {
        chatId: string;
        chatName: string;
    };
}

// Типы для AsyncStorage
export interface StoredUserData {
    user: User;
    token: string;
    theme: ThemeMode;
}

// Типы для API ответов
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: User;
    token: string;
}
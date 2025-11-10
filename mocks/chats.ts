import { Chat } from "../types";
import { currentUser, otherUsers } from "./currentUser";
import { getGroupChatMessages, getLastGroupMessage } from "./messages/groupChatMessages";
import { getLastMessage, getPersonalChatMessages } from "./messages/personalChatMessages";

// Список чатов (2 чата: персональный и групповой)
export const chats: Chat[] = [
    {
        id: "chat-personal-1",
        name: "Мария Сидорова",
        type: "personal",
        participants: [currentUser.id, otherUsers[0].id], // Алексей и Мария
        lastMessage: getLastMessage(),
        unreadCount: 3,
        avatar: otherUsers[0].avatar,
        messages: getPersonalChatMessages(),
    },
    {
        id: "chat-group-1",
        name: "Команда разработки",
        type: "group",
        participants: [
            currentUser.id, // Алексей (админ)
            otherUsers[0].id, // Мария
            otherUsers[1].id, // Дмитрий
            otherUsers[2].id, // Анна
            otherUsers[3].id, // Сергей
        ],
        lastMessage: getLastGroupMessage(),
        unreadCount: 7,
        avatar: "https://i.pravatar.cc/150?img=group",
        description: "Обсуждение задач и планов разработки",
        messages: getGroupChatMessages(),
    },
];

// Функция для получения чата по ID
export const getChatById = (chatId: string): Chat | undefined => {
    return chats.find((chat) => chat.id === chatId);
};

// Функция для получения всех чатов
export const getAllChats = (): Chat[] => {
    return chats;
};

// Функция для получения персональных чатов
export const getPersonalChats = (): Chat[] => {
    return chats.filter((chat) => chat.type === "personal");
};

// Функция для получения групповых чатов
export const getGroupChats = (): Chat[] => {
    return chats.filter((chat) => chat.type === "group");
};

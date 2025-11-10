// Экспорт всех данных для задания React Native разработчика

// Пользователи
export {
    currentUser,
    otherUsers,
    getUserById,
    getAllUsers,
} from "./currentUser";

// Чаты
export {
    chats,
    getChatById,
    getAllChats,
    getPersonalChats,
    getGroupChats,
} from "./chats";

// Сообщения
export {
    personalChatMessages,
    getPersonalChatMessages,
    getLastMessages,
} from "./messages/personalChatMessages";

export {
    groupChatMessages,
    getGroupChatMessages,
    getLastGroupMessages,
} from "./messages/groupChatMessages";

// Темы
export { lightTheme, darkTheme, getTheme, getOppositeTheme } from "./themes";

// Вспомогательные функции для работы с данными
export const getMessagesByChatId = (chatId: string) => {
    if (chatId === "chat-personal-1") {
        return personalChatMessages;
    } else if (chatId === "chat-group-1") {
        return groupChatMessages;
    }
    return [];
};

// Функция для получения непрочитанных сообщений
export const getUnreadMessagesCount = (chatId: string): number => {
    const messages = getMessagesByChatId(chatId);
    return messages.filter((message) => !message.isRead).length;
};

// Функция для пометки сообщений как прочитанных
export const markMessagesAsRead = (chatId: string, userId: string) => {
    const messages = getMessagesByChatId(chatId);
    messages.forEach((message) => {
        if (message.senderId !== userId) {
            message.isRead = true;
        }
    });
};

// Функция для добавления нового сообщения
export const addMessage = (chatId: string, senderId: string, text: string) => {
    const messages = getMessagesByChatId(chatId);
    const newMessage = {
        id: `msg-${Date.now()}`,
        chatId,
        senderId,
        text,
        timestamp: new Date().toISOString(),
        isRead: false,
        type: "text" as const,
    };
    messages.push(newMessage);
    return newMessage;
};

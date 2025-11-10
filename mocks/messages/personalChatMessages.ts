import { Message } from "../../types";
import { currentUser, otherUsers } from "../currentUser";

// Сообщения для персонального чата (Алексей и Мария)
export const personalChatMessages: Message[] = [
    {
        id: "msg-1",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Привет! Как дела с проектом?",
        timestamp: "2024-01-20T09:30:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-2",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Привет! Всё хорошо, работаем над новой функциональностью. А у тебя как?",
        timestamp: "2024-01-20T09:32:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-3",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Тоже всё отлично! Завтра презентация у клиента, немного волнуюсь 😅",
        timestamp: "2024-01-20T09:35:22Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-4",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "У тебя всё получится! Ты же профессионал 👍",
        timestamp: "2024-01-20T09:36:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-5",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Спасибо за поддержку! А что нового в твоём проекте?",
        timestamp: "2024-01-20T09:38:12Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-6",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Добавляем систему уведомлений и улучшаем UX. Планируем релиз на следующей неделе",
        timestamp: "2024-01-20T09:40:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-7",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Звучит интересно! Покажи результат, когда будет готово",
        timestamp: "2024-01-20T09:42:18Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-8",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Конечно! Обязательно покажу",
        timestamp: "2024-01-20T09:43:05Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-9",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Кстати, ты не слышал про новую конференцию по React Native?",
        timestamp: "2024-01-21T14:20:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-10",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Да, видел! Очень интересная программа. Планируешь идти?",
        timestamp: "2024-01-21T14:22:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-11",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Думаю да, особенно интересны доклады про производительность",
        timestamp: "2024-01-21T14:25:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-12",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! Может сходим вместе?",
        timestamp: "2024-01-21T14:26:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-13",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Отличная идея! Тогда можем обсудить после докладов",
        timestamp: "2024-01-21T14:28:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-14",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Договорились! 👍",
        timestamp: "2024-01-21T14:29:10Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-15",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Как прошла презентация?",
        timestamp: "2024-01-22T16:30:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-16",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Клиент остался доволен! 🎉",
        timestamp: "2024-01-22T16:35:22Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-17",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Поздравляю! Я же говорил, что у тебя всё получится 😊",
        timestamp: "2024-01-22T16:37:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-18",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Спасибо! Теперь можно немного расслабиться",
        timestamp: "2024-01-22T16:39:12Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-19",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Заслуженно! Может вечером в кафе?",
        timestamp: "2024-01-22T16:41:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-20",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Отличная идея! В 19:00?",
        timestamp: "2024-01-22T16:43:18Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-21",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Договорились! Увидимся в 19:00",
        timestamp: "2024-01-22T16:44:05Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-22",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Отлично провели время! Спасибо за компанию 😊",
        timestamp: "2024-01-22T22:15:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-23",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Мне тоже очень понравилось! Давай повторим на выходных",
        timestamp: "2024-01-22T22:17:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-24",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Конечно! Может в кино сходим?",
        timestamp: "2024-01-22T22:19:12Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-25",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! Какие фильмы тебе нравятся?",
        timestamp: "2024-01-22T22:21:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-26",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Люблю фантастику и комедии. А ты?",
        timestamp: "2024-01-22T22:23:18Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-27",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Тоже! Особенно Marvel и DC",
        timestamp: "2024-01-22T22:25:05Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-28",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Супер! Тогда найдём что-нибудь интересное",
        timestamp: "2024-01-22T22:26:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-29",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Договорились! 👍",
        timestamp: "2024-01-22T22:28:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-30",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Спокойной ночи! 😴",
        timestamp: "2024-01-22T22:30:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-31",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Спокойной ночи! Сладких снов 🌙",
        timestamp: "2024-01-22T22:31:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-32",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Доброе утро! Как спалось?",
        timestamp: "2024-01-23T08:15:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-33",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Доброе утро! Отлично спалось, спасибо! А ты как?",
        timestamp: "2024-01-23T08:17:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-34",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Тоже хорошо! Готовлюсь к новому проекту",
        timestamp: "2024-01-23T08:19:12Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-35",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Интересно! Расскажи подробнее",
        timestamp: "2024-01-23T08:21:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-36",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Это мобильное приложение для фитнеса. Очень крутая идея!",
        timestamp: "2024-01-23T08:23:18Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-37",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Звучит классно! Удачи с проектом 🚀",
        timestamp: "2024-01-23T08:25:05Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-38",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Спасибо! Буду держать в курсе",
        timestamp: "2024-01-23T08:26:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-39",
        chatId: "chat-personal-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! Увидимся на выходных в кино",
        timestamp: "2024-01-23T08:28:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-40",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Конечно! Уже жду 😊",
        timestamp: "2024-01-23T08:30:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "msg-41",
        chatId: "chat-personal-1",
        senderId: otherUsers[0].id, // Мария
        text: "Как дела? Что нового?",
        timestamp: "2024-01-25T15:45:30Z",
        isRead: false,
        type: "text",
    },
];

// Функция для получения сообщений персонального чата
export const getPersonalChatMessages = (): Message[] => {
    return personalChatMessages;
};

// Функция для получения последних N сообщений
export const getLastMessages = (count: number): Message[] => {
    return personalChatMessages.slice(-count);
};

// Функция для получения последнего сообщения
export const getLastMessage = (): Message => {
    return personalChatMessages[personalChatMessages.length - 1];
};
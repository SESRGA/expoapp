import { Message } from "../../types";
import { currentUser, otherUsers } from "../currentUser";

// Сообщения для группового чата "Команда разработки"
export const groupChatMessages: Message[] = [
    {
        id: "group-msg-1",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей (админ)
        text: "Добро пожаловать в чат команды разработки! 👋",
        timestamp: "2024-01-20T10:00:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-2",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Спасибо! Рада быть частью команды!",
        timestamp: "2024-01-20T10:02:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-3",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Привет всем! Готов к работе 💪",
        timestamp: "2024-01-20T10:05:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-4",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Привет! Очень интересный проект",
        timestamp: "2024-01-20T10:08:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-5",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Приветствую! Давайте начнём с планирования",
        timestamp: "2024-01-20T10:12:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-6",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! У нас есть план на первую итерацию. Завтра обсудим детали",
        timestamp: "2024-01-20T10:15:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-7",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Алексей, а какой стек технологий мы используем?",
        timestamp: "2024-01-20T10:18:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-8",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "React Native, TypeScript, Redux Toolkit, и Firebase для бэкенда",
        timestamp: "2024-01-20T10:20:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-9",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Отлично! У меня есть опыт с React Native",
        timestamp: "2024-01-20T10:22:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-10",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "А я больше по дизайну и UX. Буду помогать с интерфейсом",
        timestamp: "2024-01-20T10:25:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-11",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Я занимаюсь тестированием. Буду писать автотесты",
        timestamp: "2024-01-20T10:28:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-12",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! У нас получилась сильная команда. Завтра в 10:00 встреча",
        timestamp: "2024-01-20T10:30:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-13",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Понял! Буду готов",
        timestamp: "2024-01-20T10:32:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-14",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Отлично! Увидимся завтра",
        timestamp: "2024-01-20T10:35:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-15",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "До встречи! 👋",
        timestamp: "2024-01-20T10:38:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-16",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Доброе утро, команда! Как дела?",
        timestamp: "2024-01-21T09:00:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-17",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Доброе утро! Готов к работе",
        timestamp: "2024-01-21T09:02:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-18",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Утро доброе! Уже настроила рабочее место",
        timestamp: "2024-01-21T09:05:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-19",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Доброе утро! Готовлю макеты для новых экранов",
        timestamp: "2024-01-21T09:08:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-20",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Утро! Настроил тестовое окружение",
        timestamp: "2024-01-21T09:12:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-21",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! Начинаем в 10:00. У всех всё готово?",
        timestamp: "2024-01-21T09:15:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-22",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Готов!",
        timestamp: "2024-01-21T09:16:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-23",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Готова!",
        timestamp: "2024-01-21T09:17:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-24",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Готова!",
        timestamp: "2024-01-21T09:18:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-25",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Готов!",
        timestamp: "2024-01-21T09:19:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-26",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! Тогда начинаем встречу",
        timestamp: "2024-01-21T10:00:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-27",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Итак, у нас есть 4 основные задачи на эту итерацию...",
        timestamp: "2024-01-21T10:05:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-28",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Алексей, а какая приоритетность задач?",
        timestamp: "2024-01-21T10:08:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-29",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "1. Авторизация (высокий приоритет)\n2. Главный экран (высокий)\n3. Чат (средний)\n4. Профиль (низкий)",
        timestamp: "2024-01-21T10:10:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-30",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Понял! Беру авторизацию",
        timestamp: "2024-01-21T10:12:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-31",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "А я займусь главным экраном",
        timestamp: "2024-01-21T10:15:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-32",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Я сделаю дизайн для всех экранов",
        timestamp: "2024-01-21T10:18:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-33",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "А я буду писать тесты по мере готовности функций",
        timestamp: "2024-01-21T10:20:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-34",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! У всех есть задачи. Встречаемся каждый день в 10:00",
        timestamp: "2024-01-21T10:22:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-35",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Понял! Начинаю работу над авторизацией",
        timestamp: "2024-01-21T10:25:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-36",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "У меня вопрос по главному экрану - нужны ли анимации?",
        timestamp: "2024-01-21T11:30:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-37",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Да, обязательно! Анимации делают интерфейс более живым",
        timestamp: "2024-01-21T11:32:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-38",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Согласен с Марией. Анимации важны для UX",
        timestamp: "2024-01-21T11:35:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-39",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Понял! Буду использовать React Native Animated",
        timestamp: "2024-01-21T11:38:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-40",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Авторизация готова! Можете тестировать",
        timestamp: "2024-01-22T14:20:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-41",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Отлично! Запускаю автотесты",
        timestamp: "2024-01-22T14:22:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-42",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Тесты прошли успешно! 🎉",
        timestamp: "2024-01-22T14:25:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-43",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Супер! Анна, отличная работа!",
        timestamp: "2024-01-22T14:27:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-44",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Спасибо! Теперь займусь чатом",
        timestamp: "2024-01-22T14:30:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-45",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Главный экран тоже почти готов! Осталось добавить анимации",
        timestamp: "2024-01-22T15:45:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-46",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Отлично! Можешь показать результат?",
        timestamp: "2024-01-22T15:47:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-47",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Конечно! Завтра покажу на встрече",
        timestamp: "2024-01-22T15:49:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-48",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! Команда работает очень продуктивно 👍",
        timestamp: "2024-01-22T15:52:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-49",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Согласен! У нас отличная команда",
        timestamp: "2024-01-22T15:55:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-50",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Спасибо всем за продуктивную работу! 🚀",
        timestamp: "2024-01-22T15:58:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-51",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "До встречи завтра в 10:00!",
        timestamp: "2024-01-22T16:00:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-52",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "До встречи!",
        timestamp: "2024-01-22T16:02:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-53",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "До завтра!",
        timestamp: "2024-01-22T16:05:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-54",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Увидимся завтра!",
        timestamp: "2024-01-22T16:07:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-55",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Доброе утро, команда!",
        timestamp: "2024-01-23T09:30:00Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-56",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Доброе утро! Как дела с задачами?",
        timestamp: "2024-01-23T09:32:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-57",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Главный экран готов! Можете тестировать",
        timestamp: "2024-01-23T09:35:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-58",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Чат тоже почти готов! Осталось немного",
        timestamp: "2024-01-23T09:38:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-59",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Тесты для главного экрана готовы!",
        timestamp: "2024-01-23T09:41:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-60",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! Команда работает на отлично! 🎉",
        timestamp: "2024-01-23T09:44:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-61",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Спасибо! Дизайн для профиля тоже готов",
        timestamp: "2024-01-23T09:47:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-62",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Супер! Тогда можем переходить к следующей итерации",
        timestamp: "2024-01-23T09:50:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-63",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Отлично! Что будем делать дальше?",
        timestamp: "2024-01-23T09:53:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-64",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Обсудим на встрече в 10:00",
        timestamp: "2024-01-23T09:55:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-65",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Понял! Буду готов",
        timestamp: "2024-01-23T09:57:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-66",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Готов к встрече!",
        timestamp: "2024-01-23T09:59:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-67",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Готова!",
        timestamp: "2024-01-23T10:01:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-68",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Готов!",
        timestamp: "2024-01-23T10:03:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-69",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Отлично! Начинаем встречу",
        timestamp: "2024-01-23T10:05:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-70",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "У нас отличные результаты! Все задачи выполнены",
        timestamp: "2024-01-23T10:10:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-71",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Спасибо! Было интересно работать над проектом",
        timestamp: "2024-01-23T10:13:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-72",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Согласен! Отличная команда",
        timestamp: "2024-01-23T10:16:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-73",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Было здорово работать вместе! 🎉",
        timestamp: "2024-01-23T10:19:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-74",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Спасибо всем за продуктивную работу!",
        timestamp: "2024-01-23T10:22:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-75",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Спасибо команде! Вы все большие молодцы! 👏",
        timestamp: "2024-01-23T10:25:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-76",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Спасибо за отличное руководство!",
        timestamp: "2024-01-23T10:28:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-77",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "Было здорово! Жду следующих проектов",
        timestamp: "2024-01-23T10:31:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-78",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "Согласна! Очень продуктивная работа",
        timestamp: "2024-01-23T10:34:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-79",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "До встречи в следующих проектах!",
        timestamp: "2024-01-23T10:37:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-80",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "До встречи! Успехов всем! 🚀",
        timestamp: "2024-01-23T10:40:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-81",
        chatId: "chat-group-1",
        senderId: otherUsers[2].id, // Анна
        text: "Всем успехов! 👋",
        timestamp: "2024-01-23T10:43:20Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-82",
        chatId: "chat-group-1",
        senderId: otherUsers[1].id, // Дмитрий
        text: "До свидания!",
        timestamp: "2024-01-23T10:46:15Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-83",
        chatId: "chat-group-1",
        senderId: otherUsers[0].id, // Мария
        text: "До встречи! 😊",
        timestamp: "2024-01-23T10:49:30Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-84",
        chatId: "chat-group-1",
        senderId: otherUsers[3].id, // Сергей
        text: "Увидимся!",
        timestamp: "2024-01-23T10:52:45Z",
        isRead: true,
        type: "text",
    },
    {
        id: "group-msg-85",
        chatId: "chat-group-1",
        senderId: currentUser.id, // Алексей
        text: "Как дела с новым проектом?",
        timestamp: "2024-01-25T16:20:15Z",
        isRead: false,
        type: "text",
    },
];

// Функция для получения сообщений группового чата
export const getGroupChatMessages = (): Message[] => {
    return groupChatMessages;
};

// Функция для получения последних N сообщений
export const getLastGroupMessages = (count: number): Message[] => {
    return groupChatMessages.slice(-count);
};

// Функция для получения последнего сообщения
export const getLastGroupMessage = (): Message => {
    return groupChatMessages[groupChatMessages.length - 1];
};

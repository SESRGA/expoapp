import { User } from "../types";

// Постоянный авторизованный пользователь
export const currentUser: User = {
    id: "current-user-123",
    name: "Алексей Петров",
    email: "alexey.petrov@example.com",
    avatar: "https://i.pravatar.cc/150?img=1",
    phone: "+7 (999) 123-45-67",
    createdAt: "2024-01-15T10:30:00Z",
    isOnline: true,
};

// Дополнительные пользователи для чатов
export const otherUsers: User[] = [
    {
        id: "user-456",
        name: "Мария Сидорова",
        email: "maria.sidorova@example.com",
        avatar: "https://i.pravatar.cc/150?img=2",
        phone: "+7 (999) 234-56-78",
        createdAt: "2024-01-10T14:20:00Z",
        isOnline: false,
    },
    {
        id: "user-789",
        name: "Дмитрий Козлов",
        email: "dmitry.kozlov@example.com",
        avatar: "https://i.pravatar.cc/150?img=3",
        phone: "+7 (999) 345-67-89",
        createdAt: "2024-01-12T09:15:00Z",
        isOnline: true,
    },
    {
        id: "user-101",
        name: "Анна Волкова",
        email: "anna.volkova@example.com",
        avatar: "https://i.pravatar.cc/150?img=4",
        phone: "+7 (999) 456-78-90",
        createdAt: "2024-01-08T16:45:00Z",
        isOnline: true,
    },
    {
        id: "user-112",
        name: "Сергей Новиков",
        email: "sergey.novikov@example.com",
        avatar: "https://i.pravatar.cc/150?img=5",
        phone: "+7 (999) 567-89-01",
        createdAt: "2024-01-20T11:30:00Z",
        isOnline: false,
    },
];

// Функция для получения пользователя по ID
export const getUserById = (userId: string): User | undefined => {
    if (userId === currentUser.id) {
        return currentUser;
    }
    return otherUsers.find((user) => user.id === userId);
};

// Функция для получения всех пользователей (включая текущего)
export const getAllUsers = (): User[] => {
    return [currentUser, ...otherUsers];
};

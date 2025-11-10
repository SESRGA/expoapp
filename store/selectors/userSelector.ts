import { User } from '@/types';
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

const selectUsers = (state: RootState) => state.chats.users;

const userSelectorsCache = new Map<string, (state: RootState) => User>();

export const selectUserById = (userId: string) => {
    const cacheKey = userId;

    if (userSelectorsCache.has(cacheKey)) {
        return userSelectorsCache.get(cacheKey)!;
    }

    const selector = createSelector(
        [selectUsers],
        (users): User => {
            const user = users.find(u => u.id === userId);
            return user || {} as User;
        }
    );

    userSelectorsCache.set(cacheKey, selector);
    return selector;
}

export const selectCurrentUser = selectUserById('current-user-123')

export const selectOtherUsers = () => 
    createSelector(
        [selectUsers],
        (users): User[] | null => {
            const otherUsers = users.filter(u => u.id !== 'current-user-123');
            return otherUsers || null;
        }
    )
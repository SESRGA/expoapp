import { Chat } from '@/types';
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

const selectChats = (state: RootState) => state.chats.chats;

export const selectChatById = (chatId: string) =>
  createSelector(
    [selectChats],
    (chats): Chat | null => {
        const chat = chats.find(c => c.id === chatId);
        return chat || null;
    }
  );

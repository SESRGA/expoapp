import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Chat, Message, User } from '../types';

export type ChatState = {
  users: User[];
  chats: Chat[];
};

const initialState: ChatState = {
  users: [],
  chats: [],
};

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setData: (state, action: PayloadAction<ChatState>) => {
      state.users = action.payload.users;
      state.chats = action.payload.chats;
    },
    addMessage: (
      state,
      action: PayloadAction<{ chatId: string; message: Message }>
    ) => {
      const { chatId, message } = action.payload;
      const chat = state.chats.find(chat => chat.id === chatId)

      if (chat) {
        chat.messages.push(message);
        chat.lastMessage = message;
      }
    },
  },
});

export const { setData, addMessage } = chatSlice.actions;
export default chatSlice.reducer;

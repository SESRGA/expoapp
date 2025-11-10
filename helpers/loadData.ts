import { getAllChats } from './../mocks/chats';
import { getAllUsers } from './../mocks/currentUser';

export function loadInitialData() {
//псевдозагрузка данных
  const usersData = getAllUsers();
  const chatsData = getAllChats();

  return {
    users: usersData,
    chats: chatsData,
  };
}

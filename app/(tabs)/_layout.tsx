import TabBar from '@/components/TabBar';
import { loadInitialData } from '@/helpers/loadData';
import { setData } from '@/store/chatSlice';
import { store } from '@/store/store';
import { Slot } from 'expo-router';
import { useEffect } from 'react';

export default function TabsLayout() {
  useEffect(() => {
    const data = loadInitialData();
    store.dispatch(setData(data));
  }, []);
  return (
    <>
      <Slot />
      <TabBar />
    </>
  );
}

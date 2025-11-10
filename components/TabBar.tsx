import { IconSymbol } from '@/components/IconSymbol';
import { router, usePathname } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const TabBar = () => {
  const pathname = usePathname();

  const getIconColor = (path: string) =>
    pathname === path ? '#007aff' : '#8e8e93';

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.push('/chats')} style={styles.iconContainer}>
        <IconSymbol size={28} name="chats" color={getIconColor('/chats')} />
        <Text style={{ color: getIconColor('/chats'), fontSize: 12 }}>
          Чаты
        </Text>
      </Pressable>

      <Pressable onPress={() => router.push('/settings')} style={styles.iconContainer}>
        <IconSymbol size={28} name="menu" color={getIconColor('/settings')} />
        <Text style={{ color: getIconColor('/settings'), fontSize: 12 }}>
          Настройки
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#00000033',
    paddingVertical: 10,        
    backgroundColor: '#1D212F',
  },
  iconContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
})

export default TabBar;
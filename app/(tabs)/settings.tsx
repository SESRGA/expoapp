import { IconSymbol } from "@/components/IconSymbol";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const MenuScreen = () => {
  const exit = () => {
    router.replace('/');
  }
  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={exit} style={styles.button}>
          <IconSymbol color='white' name='exit'/>
          <Text style={styles.buttonText}>Выйти</Text>
        </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: 'flex',
    backgroundColor: '#07080C',
    alignItems: 'center',
    justifyContent: 'center'
  },
  button: {
    width: '80%',
    display: 'flex',
    textAlign: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#252C48',
    paddingLeft: 12,
    borderRadius: 12,
    height: 44,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
  }
})

export default MenuScreen;
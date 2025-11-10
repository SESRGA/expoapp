
import ChatBlock from "@/components/ChatBlock";
import Header from "@/components/Header";
import { RootState } from "@/store/store";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";

const TITLE = 'Чаты'

const ChatsScreen = () => {
  const chats = useSelector((state: RootState) => state.chats.chats);
  
  const headerSubtitle = `${chats.length} чата`
  return (
    <View style={styles.container}>
      <Header title={TITLE} subTitle={headerSubtitle}/>
      <ScrollView style={styles.chatContainer}>
        {chats.map((chat, id) => <ChatBlock chat={chat} isBlackBackground={ id%2 === 1 } key={chat.id}/>)}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  chatContainer: {
    flex: 1,
    backgroundColor: '#07080C',
  }
})

export default ChatsScreen;
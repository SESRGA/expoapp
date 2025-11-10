import Header from '@/components/Header';
import { IconSymbol } from '@/components/IconSymbol';
import MessageBlock from '@/components/MessageBlock';
import { addMessage } from '@/store/chatSlice';
import { selectChatById } from '@/store/selectors/chatSelector';
import { selectCurrentUser } from '@/store/selectors/userSelector';
import { Message } from '@/types';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

export const ChatScreen = () => {
  const { chatId } = useLocalSearchParams();
  const [newMessage, setNewMessage] = useState('')
  const currentUser = useSelector(selectCurrentUser);
  const scrollRef = useRef<ScrollView>(null)
  const chat = useSelector(selectChatById(chatId as string)) 
  const subTitle = chat?.type === 'group' ? `${chat.participants.length} участников` : ''
  const [inputHeight, setInputHeight] = useState(48); 
  const dispatch = useDispatch();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated: false });
    }
  }, [chat?.messages]);

  const SendMessage = () => {
    const message: Message = {
      id: Date.now().toString(),
      // если чата нет - кнопка не активна
      chatId: chatId as string,
      senderId: currentUser.id,
      text: newMessage,
      timestamp: new Date().toISOString(),
      isRead: false,
      type: 'text'
    }

    dispatch(addMessage({ chatId: chatId as string, message }));
    setNewMessage('');
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
    >
        <Header title={chat?.name || ''} subTitle={subTitle} isChatHeader={true} img={chat?.avatar}/>
        {chat ?
            <ScrollView style={styles.chatContainer} ref={scrollRef}>
                {chat.messages.map(message => <MessageBlock message={message} key={message.id}/>)}
            </ScrollView>
            : <Text style={styles.chatNotFound}>Чат не найден</Text>
        }
        <View style={styles.inputContainer}>
          <TextInput 
            style={[styles.input, { height: Math.max(48, inputHeight) }]}
            value={newMessage}
            onChangeText={setNewMessage}
            placeholderTextColor='white'
            aria-disabled={!chat}
            multiline={true}
            onContentSizeChange={(event) => {
              setInputHeight(event.nativeEvent.contentSize.height);
            }}
          />
          <TouchableOpacity style={styles.sendButton} disabled={!chat} onPress={SendMessage}><IconSymbol size={28} name='send' color='white'/></TouchableOpacity>
        </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  chatContainer: {
    flex: 1,
    display: 'flex',
    backgroundColor: '#07080C',
    padding: 8,
  },
  chatNotFound: {
    color: 'white',
    fontSize: 48,
    flex: 1,
    backgroundColor: '#07080C',
  },
  inputContainer: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: '#1D212F',
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    gap: 36
  },
  input: {
    width: '80%',
    backgroundColor: '#07080C',
    minHeight: 48,
    borderRadius: 12,
    color: 'white',
    paddingLeft: 12,
    maxHeight: 300,
    textAlignVertical: 'center',
    paddingTop: 14,
    fontSize: 16
  },
  sendButton: {
  }
})

export default ChatScreen;

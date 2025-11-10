import GetTime from "@/helpers/getTime";
import { Chat } from "@/types";
import { router } from 'expo-router';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ChatBlock = ({ chat, isBlackBackground }: { chat: Chat, isBlackBackground: boolean }) => {
    const containerBg = isBlackBackground ? styles.blackBg : styles.grayBg
    const lastMessageTime = chat.lastMessage?.timestamp ? GetTime({ timeString: chat.lastMessage.timestamp }) : null

    return (
        <TouchableOpacity style={{...styles.container, ...containerBg}} onPress={() => router.push(`/${chat.id}`)}>
            <Image source={{ uri: chat.avatar }} style={styles.avatar}/>
            <View style={styles.contentContainer}>
                <Text style={styles.name}>{chat.name}</Text>
                <Text style={styles.lastMessage}>{chat.lastMessage?.text}</Text>
            </View>
            <View style={styles.subContentContainer}>
                <Text style={styles.time}>{lastMessageTime}</Text>
                <Text style={styles.unreadCount}>{chat.unreadCount}</Text>
            </View>
        </TouchableOpacity>
    )
}

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        height: 68,
        width: '100%',
        paddingHorizontal: 16,
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    blackBg: {
        backgroundColor: '#07080C'
    },
    grayBg: {
        backgroundColor: '#1D212F',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        padding: 12,
        justifyContent: 'flex-start',
        gap: 4,
        width: screenWidth - 112,
    },
    name: {
        color: 'white',
        fontWeight: 400,
        fontSize: 16,
        lineHeight: 18
    },
    lastMessage: {
        color: '#9196A8',
        fontWeight: 400,
        fontSize: 13,
    },
    subContentContainer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-end',
        gap: 8
    },
    time: {
        color: '#9196A8',
        fontWeight: 400,
        fontSize: 10,
    },
    unreadCount: {
        color: 'white',
        fontSize: 13,
        backgroundColor: '#29C7D5',
        borderRadius: 10,
        paddingVertical: 4,
        paddingHorizontal: 8,
    }
})

export default ChatBlock;
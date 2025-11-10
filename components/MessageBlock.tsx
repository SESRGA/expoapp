import GetTime from "@/helpers/getTime";
import { selectCurrentUser, selectUserById } from "@/store/selectors/userSelector";
import { Message } from "@/types";
import { Image, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

const MessageBlock = ({message}: {message: Message}) => {
    const currentUser = useSelector(selectCurrentUser);
    return (
        message.senderId === currentUser.id
            ? <CurrentUsersMessage message={message} /> 
            : <AnotherUsersMessage message={message} />
    )
}

const CurrentUsersMessage = ({message}: {message: Message}) => (
    <View style={styles.currentUsersMessageContainer}>
        <Text style={styles.messagesText}>{message.text}</Text>
        <Text style={styles.time}>{GetTime({timeString: message.timestamp})}</Text>
    </View>
)

const AnotherUsersMessage = ({message}: {message: Message}) => {
    const user = useSelector(selectUserById(message.senderId))
    return (
        <View style={styles.messageBlock}>
            <Image source={{ uri: user.avatar }} style={styles.avatar}/>
            <View style={styles.anotherUsersMessageContainer}>
                <Text style={styles.title}>{user.name}</Text>
                <Text style={styles.messagesText}>{message.text}</Text>
                <Text style={styles.time}>{GetTime({timeString: message.timestamp})}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    currentUsersMessageContainer: {
        backgroundColor: '#373E56',
        width: '80%',
        alignSelf: 'flex-end',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 3,
        padding: 12,
        position: 'relative',
        margin: 6,
    },
    messageBlock: {
        width: '80%',
        display: 'flex',
        alignItems: 'flex-end',
        flexDirection: 'row',
        margin: 6,
    },
    anotherUsersMessageContainer: {
        backgroundColor: '#1D212F',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        borderBottomLeftRadius: 3,
        borderBottomRightRadius: 12,
        padding: 12,
        position: 'relative',
        gap: 4,
        width: '100%',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 6,
    },
    title: {
        color: '#35D161',
        fontWeight: 500,
        fontSize: 13,
        lineHeight: 15,
    },
    messagesText: {
        color: 'white',
        fontWeight: 400,
        fontSize: 15,
        lineHeight: 18,
    },
    time: {
        color: '#9196A8',
        fontWeight: 400,
        fontSize: 10,
        position: 'absolute',
        right: 12,
        bottom: 12,
    }
})

export default MessageBlock;
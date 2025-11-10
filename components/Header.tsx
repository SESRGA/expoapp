import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { IconSymbol } from "./IconSymbol";

const Header = ({ title, subTitle, isChatHeader = false, img }: { title: string, subTitle?: string, isChatHeader?: boolean, img?: string}) => {
    
    const backToChats = () => {
        router.replace('/(tabs)/chats');
    };

    return (
        <View style={styles.container}>
            {isChatHeader && <TouchableOpacity
                onPress={backToChats}
                style={styles.arrow}
            >
                <IconSymbol size={28} name="arrow" color='white'/>    
            </TouchableOpacity>}
            <View style={[styles.contentContainer, !isChatHeader && { width: '100%' }]}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subTitle}>{subTitle || null}</Text>
            </View>
            {isChatHeader && <Image source={{ uri: img }} style={styles.avatar}/>}
        </View>
)};

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        height: 112,
        width: '100%',
        paddingTop: 48,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1D212F',
        borderBottomColor: '#00000033',
        borderBottomWidth: 1,
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 2,
    },
    title: {
        color: 'white',
        fontWeight: 500,
        fontSize: 16
    },
    subTitle: {
        color: '#9196A8',
        fontWeight: 400,
        fontSize: 13
    },
    arrow: {
        marginLeft: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 12
    },
})

export default Header;
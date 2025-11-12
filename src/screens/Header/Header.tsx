import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { styles } from './styles';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type props = {
    showBell?: boolean;
};


export default function Header({ showBell = true }: props) {
    const navigation = useNavigation<any>();
    const [avatarUri, setAvatarUri] = useState<string | null>(null);
    const [notificationcount, setNotificationcount] = useState<number>(0);

    useEffect(() => {
        AsyncStorage.getItem('user_avater')
            .then(uri => {
                if (uri) setAvatarUri(uri);
            })
            .catch(err => console.error('Error loading avater:', err));

        setNotificationcount(2);
    }, []);
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.navigate('MyProfileScreen'as never)}>
                <Image
                    source={
                        avatarUri
                        ? {uri : avatarUri}
                        :require('../../assets/Image/HossamAbdallah.png')
                    }
                style={styles.avatar}
                />
            </TouchableOpacity>
            <Text style={styles.title}>Home</Text>
            <TouchableOpacity onPress={() => navigation.navigate('NotificationsScreen')}>
                <Icon name="notifications-outline" size={28} color="#000" />
                {notificationcount>0 && (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>
                            {notificationcount>9?'9+':notificationcount}
                        </Text>
                    </View>
                )}
            </TouchableOpacity>
        </View>


    );
}    
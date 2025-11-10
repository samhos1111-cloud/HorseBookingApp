import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

export default function Header() {
    const navigation = useNavigation<any>();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Home</Text>
            <TouchableOpacity onPress={() => navigation.navigate('NotificationsScreen')}>
                <Icon name="notifications-outline" size={28} color="#000" />
            </TouchableOpacity>
        </View>


    );
}    
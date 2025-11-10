import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";


export default function BookScreen() {
  const navigation = useNavigation<any>(); 
  
    return (
        <View style={styles.container}>
            <Text>Book Screen</Text>
        </View>
    );
}
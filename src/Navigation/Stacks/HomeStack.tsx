import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../../screens/HomeScreen/HomeScreen";
import React from "react";
import screenNames from "../screenNames";
import NotificationsScreen from "../../screens/NotificationsScreen/NotificationsScreen";
import MyProfileScreen from "../../screens/MyProfileScreen/MyProfileScreen";

const Stack = createStackNavigator();


export default function HomeStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name={screenNames.HomeScreen} component={HomeScreen} />
            <Stack.Screen name={screenNames.NotificationsScreen} component={NotificationsScreen} />
            <Stack.Screen name={screenNames.MyProfileScreen} component={MyProfileScreen} />
            {/* <stack.Screen name={screenNames.SETTINGS} component={SETTINGS} /> */}
        </Stack.Navigator>
    );
}
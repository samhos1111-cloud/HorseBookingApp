import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import HomeStack from "./Stacks/HomeStack";
import BookScreen from "../screens/bookScreen/bookScreen";
import GeneralInfo from "../screens/info/GeneralInfo";
import MyProfileScreen from "../screens/MyProfileScreen/MyProfileScreen";

const Stack = createStackNavigator();  
 
export default function MainStack() {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="HomeStack" component={HomeStack} />
            <Stack.Screen name="BookScreen" component={BookScreen} />
            <Stack.Screen name="GeneralInfo" component={GeneralInfo} />
            <Stack.Screen name="MyprofileScreen" component={MyProfileScreen} />
            {/* <Stack.Screen name="NotificationsScreen" component={NotificationsScreen} /> */}
        </Stack.Navigator>
    );
}
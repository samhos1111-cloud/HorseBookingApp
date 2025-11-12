import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

export default function GeneralInfo() {
    const navigation = useNavigation<any>();

    function handleBookingPress() {
        navigation.navigate('BookScreen');
    }
    return (
        <View style={styles.container}>
            <Text style={styles.THEHeader}>
                Welcome to your EquiBook App!
            </Text>
            <Text style={styles.Body}>

                Thanks for joining our community! Did you book your ride this week! We help riders grow and improve by tracking rides using just their phones. Get started below to book your ride to you and your frinds.


            </Text>
            <TouchableOpacity style={styles.bookingButton}
            onPress={handleBookingPress}
            > 
                
            <Text style={styles.bookongButtonText}>
                Book your first ride here
            </Text>
            </TouchableOpacity>
        </View>
    );
}


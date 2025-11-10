import { ScrollView } from 'react-native';
import Header from '../Header/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import GeneralInfo from '../info/GeneralInfo';

const HomeScreen = () => {

    return (
        <SafeAreaView>
            <ScrollView>
                <Header />
                <GeneralInfo />
            </ScrollView>
        </SafeAreaView>
    );
};
export default HomeScreen;





import { StyleSheet } from 'react-native';
import { fonts } from '../utils/helpers/constans';
import Header from '../Header/Header';

export const styles = StyleSheet.create({
    container: {
        alignItems: 'center', // علشان يوسّط الصورة
        marginTop: 10,
        // flexDirection: 'row',       
        paddingHorizontal: 15,
        // justifyContent:'space-between',
        // justifyContent:'center',
        // align
        // backgroundColor: '#c8ff02ff',
        // padding

    },
    THEHeader: {
        fontSize:25,
        fontWeight: '400',
        fontFamily: fonts.CairoBold,
        paddingTop:20,
        paddingBottom:20,
    },
    Body: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: fonts.CairoBold,

    },
    bookongButtonText: {
        fontSize: 18,
        fontWeight: '600',
        fontFamily: fonts.CairoBold,
        color: '#000',
        textAlign: 'center',
    },
    bookingButton: {
        marginTop: 20,
        backgroundColor: '#c8ff02ff',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
    },  
})
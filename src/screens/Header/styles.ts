import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    //  alignItems: 'center', // علشان يوسّط الصورة
    //  marginTop: 10,
    flexDirection: 'row',
    paddingHorizontal:15,
    justifyContent:'space-between',
    backgroundColor: '#c8ff02ff',
    height: 60,
    alignItems: 'center',
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop:6,
    paddingLeft:10, 
  },
})
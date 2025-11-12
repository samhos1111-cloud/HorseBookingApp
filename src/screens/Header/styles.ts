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
   avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eee',
  },
    badge: {
    position: 'absolute',
    right: -6,
    top: -4,
    backgroundColor: 'red',
    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 1,
    minWidth: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
})
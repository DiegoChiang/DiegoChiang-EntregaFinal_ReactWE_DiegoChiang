import { Colors } from '@/constants/theme';
import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  calculatorContainer:{
    flex:1,
    justifyContent:'flex-end', //alinea todos los elementos al final del mismo
    paddingBottom:20, // que no esté tan pegado abajo
  },

  mainResult: { // contener 50x50, luego 2500 si le doy igual
    color:Colors.textPrimary,
    fontSize:70,
    textAlign:'right',
    fontWeight:'400',
    fontFamily:'SpaceMono'
  },

  subResult: { // contener 2500
    color:Colors.textSecondary,
    fontSize:40,
    textAlign:'right',
    fontWeight:'300'
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 18,
    paddingHorizontal:10
  },

  button: {
    height: 80,
    width:80,
    backgroundColor: Colors.darkGray,
    borderRadius: 100,
    justifyContent: 'center',
    marginHorizontal:10
  },

  buttonText: {
    textAlign:'center',
    padding:10,
    fontSize: 30,
    color: Colors.textPrimary,
    fontWeight: '300',
    fontFamily: 'SpaceMono'
  },
})

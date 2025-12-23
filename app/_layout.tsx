import { View, Text } from 'react-native'
import { Slot } from 'expo-router'
import { useFonts } from 'expo-font'
import { Colors } from '@/constants/theme'
import { globalStyles } from '@/styles/global-styles'

const RootLayout = () => {

  const [] = useFonts({
    SpaceMono: require('@/assets/fonts/SpaceMono-Regular.ttf')
  })

  return (
    <View style={globalStyles.background} >
      <Slot/>
    </View>
  )
}

export default RootLayout

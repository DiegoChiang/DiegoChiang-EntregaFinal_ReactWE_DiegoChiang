import { globalStyles } from '@/styles/global-styles';
import { View, Text, TextProps } from 'react-native';

interface Propiedades extends TextProps {
  variant?: 'h1' | 'h2',
}

export default function ThemeText({ children, variant = 'h1', ...rest }: Propiedades) {
  return (
    <Text
      style={[
        { color: 'white', fontFamily: 'SpaceMono' },
        variant == 'h1' && globalStyles.mainResult,
        variant == 'h2' && globalStyles.subResult,
      ]}
      numberOfLines={1} adjustsFontSizeToFit // props que se repiten
      {...rest}
    >
      {children}
    </Text>
  )
}
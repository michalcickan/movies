import 'styled-components'
import { DefaultTheme as Theme } from '@react-navigation/native';
import { ReactNode } from 'react'

declare module '*.png' {
	const value: import('react-native').ImageSourcePropType
	export default value
}

declare module '*.jpg' {
	const value: import('react-native').ImageSourcePropType
	export default value
}

declare module 'styled-components' {
	export interface DefaultTheme {
		colors: Theme['colors']
	}
}

declare global {
	interface ProviderProps {
		children: ReactNode
	}
}

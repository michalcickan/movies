import { createURL } from 'expo-linking'
import * as SplashScreen from 'expo-splash-screen'
import * as React from 'react'
import { useColorScheme } from 'react-native'
import { Navigation } from './navigation'
import { adaptNavigationTheme, MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper'
import { DarkTheme as NavigationDarkTheme, DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native'
import merge from "deepmerge"
import { AppSnackBarProvider } from "src/providers/AppSnackBarProvider"
import { PersistentFavouritesProvider } from "src/providers/PersistentFavouritesProvider"
import { ThemeProvider } from "styled-components"
import { registerRootComponent } from "expo"

SplashScreen.preventAutoHideAsync()
registerRootComponent(App);

const prefix = createURL('/')

export function App() {
	const colorScheme = useColorScheme()
	
	const { LightTheme, DarkTheme } = adaptNavigationTheme({
		reactNavigationLight: NavigationDefaultTheme,
		reactNavigationDark: NavigationDarkTheme,
	})
	
	const CombinedDefaultTheme = merge(MD3LightTheme, LightTheme);
	const CombinedDarkTheme = merge(MD3DarkTheme, DarkTheme);
	
	const theme = colorScheme === 'dark' ? CombinedDarkTheme : CombinedDefaultTheme
	
	return (
		<PaperProvider theme={ theme }>
			<ThemeProvider theme={ theme }>
				<AppSnackBarProvider>
					<PersistentFavouritesProvider>
						<Navigation
							linking={ {
								enabled: 'auto',
								prefixes: [prefix],
							} }
							onReady={ () => {
								SplashScreen.hideAsync()
							} }
						/>
					</PersistentFavouritesProvider>
				</AppSnackBarProvider>
			</ThemeProvider>
		</PaperProvider>
	)
}

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createStaticNavigation, StaticParamList, } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Home, HomeServiceProvider, HomeViewModelProvider } from 'src/navigation/screens/Home'
import { NotFound } from './screens/NotFound'
import { Favourites, FavouritesViewModelProvider } from "src/navigation/screens/Favourites"
import {
	MovieDetail,
	MovieDetailServiceProvider,
	MovieDetailViewModelProvider
} from "src/navigation/screens/MovieDetail"
import { Ionicons } from "@expo/vector-icons"
import { ScreenNames } from "src/navigation/screenNames"

const HomeTabs = createBottomTabNavigator({
	screens: {
		[ScreenNames.Home]: {
			screen: () =>
				<HomeServiceProvider>
					<HomeViewModelProvider>
						<Home />
					</HomeViewModelProvider>
				</HomeServiceProvider>,
			options: {
				title: 'Search',
				tabBarIcon: ({ color, size }) => (
					<Ionicons name="search-outline" size={ size } color={ color } />
				),
			},
		},
		[ScreenNames.Favourites]: {
			screen: () =>
				<FavouritesViewModelProvider>
					<Favourites />
				</FavouritesViewModelProvider>,
			options: {
				title: "Favourites",
				tabBarIcon: ({ color, size }) => (
					<Ionicons name="star-outline" size={ size } color={ color } />
				),
			},
		},
	},
})

const RootStack = createNativeStackNavigator({
	screens: {
		HomeTabs: {
			screen: HomeTabs,
			options: {
				title: 'Home',
				headerShown: false,
			},
		},
		[ScreenNames.MovieDetail]: {
			screen: () => <MovieDetailServiceProvider>
				<MovieDetailViewModelProvider>
					<MovieDetail />
				</MovieDetailViewModelProvider>
			</MovieDetailServiceProvider>,
			linking: {
				path: ':movie(@[a-zA-Z0-9-_]+)',
				parse: {
					user: (value) => value.replace(/^@/, ''),
				},
			},
		},
		NotFound: {
			screen: NotFound,
			options: {
				title: '404',
			},
			linking: {
				path: '*',
			},
		},
	},
})

export const Navigation = createStaticNavigation(RootStack)

type RootStackParamList = StaticParamList<typeof RootStack>

declare global {
	namespace ReactNavigation {
		interface RootParamList extends RootStackParamList {
		}
	}
}

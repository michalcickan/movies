import { MoviesListPage } from "src/components/MovieListPage/MoviesListPage"
import { MovieListViewModelContext } from "src/components/MovieListPage/MovieListViewModelProvider"
import { userHomeViewModel } from "./HomeViewModelProvider"
import { useEffect } from "react"
import { useNavigation } from "@react-navigation/native"
import { NavigationBarSearchBar } from "src/components/NavigationBarSearchBar"

export const Home = () => {
	const viewModel = userHomeViewModel()
	const navigation = useNavigation()
	
	useEffect(() => {
		navigation.setOptions({
			header: () => <NavigationBarSearchBar query={ viewModel.query } updateQuery={ viewModel.updateQuery } />,
			headerStyle: { backgroundColor: '#fff' },
			headerTitleAlign: 'center',
		})
	}, [navigation, viewModel.query])
	
	return <MovieListViewModelContext value={ viewModel }>
		<MoviesListPage />
	</MovieListViewModelContext>
}

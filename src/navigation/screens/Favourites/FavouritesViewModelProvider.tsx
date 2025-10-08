import { MovieListViewModelContext } from "src/components/MovieListPage/MovieListViewModelProvider"
import { favouritesViewModel } from "src/navigation/screens/Favourites/favouritesViewModel"

export const FavouritesViewModelProvider = ({ children }: ProviderProps) => {
	return <MovieListViewModelContext.Provider value={ favouritesViewModel() }>
		{ children }
	</MovieListViewModelContext.Provider>
}

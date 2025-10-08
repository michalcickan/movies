import { createContext, useContext } from "react"
import { MovieDetailViewModel, movieDetailViewModel } from "src/navigation/screens/MovieDetail/movieDetailViewModel"

const MovieDetailViewModelContext = createContext<MovieDetailViewModel>({
	navigationTitle: "",
	loadData: () => {
	},
	showLoader: false
})

export const MovieDetailViewModelProvider = ({ children }: ProviderProps) => {
	return <MovieDetailViewModelContext.Provider
		value={ movieDetailViewModel() }>{ children }</MovieDetailViewModelContext.Provider>
}

export const useMovieDetailViewModel = () => useContext(MovieDetailViewModelContext)


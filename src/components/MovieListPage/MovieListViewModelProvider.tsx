import { createContext, useContext } from "react"
import { MovieItemProps } from "src/components/MovieItem/MovieItemProps"

export interface MovieListViewModel {
	loadData: () => void
	movies: MovieItemProps[]
	showLoader: boolean
	emptyPlaceholder: string
	onEndReached?: () => void
}

const createMovieListRouter = (): MovieListViewModel => ({
	loadData: () => {
		throw new Error("Not implemented yet")
	},
	movies: [],
	showLoader: false,
	emptyPlaceholder: "",
})

export const MovieListViewModelContext
	= createContext<MovieListViewModel>(createMovieListRouter())

export const useMovieListViewModel = () => useContext(MovieListViewModelContext)

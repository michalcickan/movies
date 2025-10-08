import { fetchMovieDetail, Movie } from "src/api"
import { createContext, FC, ReactNode, useContext } from "react"

export interface MovieDetailService {
	getMovie(imdbId: string): Promise<Movie>
}

const createMovieDetailService = (): MovieDetailService => ({
	getMovie: (imdbId: string): Promise<Movie> => fetchMovieDetail(imdbId)
})

export const MovieDetailServiceContext = createContext<MovieDetailService>(createMovieDetailService())

interface MovieDetailServiceProviderProps {
	children: ReactNode
}

export const MovieDetailServiceProvider: FC<MovieDetailServiceProviderProps> = ({ children }) =>
	<MovieDetailServiceContext.Provider value={ createMovieDetailService() }>
		{ children }
	</MovieDetailServiceContext.Provider>

export const useMovieDetailService = () => useContext(MovieDetailServiceContext)

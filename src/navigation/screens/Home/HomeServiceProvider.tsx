import { SearchMovieItem, searchMovies, SearchResult } from "src/api"
import { createContext, ReactNode, useContext } from "react"

export interface HomeService {
	getMovies(query?: string): Promise<SearchResult<SearchMovieItem>>
}

const createHomeService = (): HomeService => ({
	getMovies: async (query?: string) => {
		return searchMovies(query)
	}
})

export const HomeServiceContext = createContext<HomeService>(createHomeService())

interface HomeServiceProviderProps {
	children: ReactNode
}

export const HomeServiceProvider = ({ children }: HomeServiceProviderProps) =>
	<HomeServiceContext.Provider value={ createHomeService() }>
		{ children }
	</HomeServiceContext.Provider>

export const useHomeService = () => useContext(HomeServiceContext)

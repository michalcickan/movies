import { PersistentMovie } from "src/storage/models/persistentMovie"
import { createContext, FC, ReactNode, useContext, useEffect, useState } from "react"
import { getFavouriteMovies, removeFavouriteMovie, storeFavouriteMovie } from "src/storage/movieStorage"

interface PersistentFavourites {
	movies: PersistentMovie[]
	
	updateMovie(movie: PersistentMovie, isFavourite: boolean): Promise<void>
	
	isFavourite(imdbID: string): boolean
}

const PersistentFavouritesContext = createContext<PersistentFavourites>({
	movies: [],
	updateMovie: () => {
		throw "Not implemented"
	},
	isFavourite: () => false
})

interface PersistentFavouritesProviderProps {
	children: ReactNode
}

export const PersistentFavouritesProvider: FC<PersistentFavouritesProviderProps> = ({ children }) => {
	const [movies, setMovies] = useState<PersistentMovie[]>([])
	const updateMovie = async (movie: PersistentMovie, isFavourite: boolean) => {
		isFavourite ? await storeFavouriteMovie(movie) : await removeFavouriteMovie(movie.imdbID)
		setMovies(await getFavouriteMovies())
	}
	const isFavourite = (id: string) => {
		return movies.findIndex(({ imdbID }) => imdbID === id) > -1
	}
	
	useEffect(() => {
		getFavouriteMovies().then((value) => {
			setMovies(value)
		})
	}, [])
	
	return <PersistentFavouritesContext.Provider value={ {
		movies,
		updateMovie,
		isFavourite,
	} }>
		{ children }
	</PersistentFavouritesContext.Provider>
}

export const usePersistentFavourites = () => useContext(PersistentFavouritesContext)

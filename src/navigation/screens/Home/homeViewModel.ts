import { useEffect, useMemo, useState } from "react"
import { SearchMovieItem } from "src/api"
import { convertMovieToProps, MovieItemProps } from "src/components/MovieItem/MovieItemProps"
import { MovieListViewModel } from "src/components/MovieListPage/MovieListViewModelProvider"
import { usePersistentFavourites } from "src/providers/PersistentFavouritesProvider"
import { convertFromAPISearchMovieItem } from "src/storage/models/persistentMovie"
import { useRouter } from "src/providers/RouterProvider"
import { useHomeService } from "src/navigation/screens/Home/HomeServiceProvider"

const kMinSearchChars = 3

export interface HomeViewModel extends MovieListViewModel {
	updateQuery(query: string): void
	
	query: string
}

export const homeViewModel = (): HomeViewModel => {
	const [showLoader, setShowLoader] = useState<boolean>(false)
	const [movies, setMovies] = useState<SearchMovieItem[]>([])
	const service = useHomeService()
	const router = useRouter()
	const favourites = usePersistentFavourites()
	const [query, setQuery] = useState<string>("")
	
	useEffect(() => {
		if (query.length < kMinSearchChars) {
			if (movies.length > 0) setMovies([])
			return
		}
		const timeout = setTimeout(() => loadData(), 400)
		return () => clearTimeout(timeout)
	}, [query])
	
	const loadData = async () => {
		try {
			setShowLoader(true)
			const searchResult = await service.getMovies(query)
			setMovies(searchResult.Search)
		} catch (e: any) {
			router.showSnackbar(e?.message || e.toString())
		} finally {
			setShowLoader(false)
		}
	}
	
	const convertedMovies: MovieItemProps[] = useMemo(() => {
		return movies?.map((item) =>
			convertMovieToProps(
				item,
				async (fav) => {
					try {
						await favourites.updateMovie(convertFromAPISearchMovieItem(item), fav)
						// router.showSnackbar(
						// 	fav ? `${ item.Title } added to favourites` : `${ item.Title } removed`
						// )
					} catch (e: any) {
						console.log(e)
						router.showSnackbar(e?.message || e.toString())
					}
				},
				favourites.isFavourite(item.imdbID),
				() => {
					router.showMovieDetail(item.imdbID)
				},
			)) ?? []
	}, [movies, favourites.movies])
	
	const emptyPlaceholder = useMemo(() => {
		if (query.length < kMinSearchChars) return "Type at least 3 chars in order to find something"
		return "We didn't find anything with this name"
	}, [query])
	
	return {
		loadData: () => {
			// only search should work
		},
		movies: convertedMovies,
		showLoader,
		updateQuery(query: string) {
			setQuery(query)
		},
		emptyPlaceholder,
		query
	}
}

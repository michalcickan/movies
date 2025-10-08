import { useMemo, useState } from "react"
import { convertPersistentMovieToProps, MovieItemProps } from "src/components/MovieItem/MovieItemProps"
import { MovieListViewModel } from "src/components/MovieListPage/MovieListViewModelProvider"
import { usePersistentFavourites } from "src/providers/PersistentFavouritesProvider"
import { useRouter } from "src/providers/RouterProvider"

export const favouritesViewModel = (): MovieListViewModel => {
	const [showLoader, setShowLoader] = useState<boolean>(false)
	const router = useRouter()
	const { movies, updateMovie } = usePersistentFavourites()
	
	const loadData = async () => {
	
	}
	
	const convertedMovies: MovieItemProps[] = useMemo(() => {
		return movies?.map((item) =>
			convertPersistentMovieToProps(
				item,
				async (fav) => {
					try {
						await updateMovie(item, fav)
					} catch (e: any) {
						router.showSnackbar(e?.message || e.toString())
					}
				},
				true,
				() => {
					router.showMovieDetail(item.imdbID)
				},
			)) ?? []
	}, [movies])
	
	return {
		loadData,
		movies: convertedMovies,
		showLoader,
		emptyPlaceholder: "You don't have any favourites. Search for some for yourself and add it"
	}
}

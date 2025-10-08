import { useMemo, useState } from "react"
import { RouteProp, useRoute } from "@react-navigation/core"
import { useRouter } from "src/providers/RouterProvider"
import { Movie } from "src/api"
import { InfoItemProps } from "src/components/InfoItem"
import { ChipsProps } from "src/components/Chips"
import { useMovieDetailService } from "src/navigation/screens/MovieDetail/MovieDetailServiceProvider"
import { RatingProps } from "src/components/Rating"
import { parseRating } from "src/utils/ratingUtils"
import { ScreenNames } from "src/navigation/screenNames"

type RootStackParamList = {
	[ScreenNames.MovieDetail]: { movieId: string }
}

export interface MovieDetailViewModel {
	navigationTitle: string
	loadData: () => void
	showLoader: boolean
	rated?: InfoItemProps
	runtime?: InfoItemProps
	released?: InfoItemProps
	director?: InfoItemProps
	actors?: InfoItemProps
	imdb?: InfoItemProps
	ratings?: InfoItemProps[]
	plot?: string
	poster?: string
	title?: string,
	genre?: ChipsProps,
	rating?: RatingProps,
}

type MovieDetailRouteProp = RouteProp<RootStackParamList, ScreenNames.MovieDetail>

export const movieDetailViewModel = (): MovieDetailViewModel => {
	const route = useRoute<MovieDetailRouteProp>()
	const [showLoader, setShowLoader] = useState<boolean>(false)
	const router = useRouter()
	const [movie, setMovie] = useState<Movie>()
	const service = useMovieDetailService()
	
	const loadData = async () => {
		try {
			setShowLoader(true)
			const id = route.params?.movieId
			const movie = await service.getMovie(id)
			console.log({ movie })
			setMovie(movie)
		} catch (e: any) {
			router.showSnackbar(e.message ?? e.toString())
		} finally {
			setShowLoader(false)
		}
	}
	
	const useInfo = (label: string, value?: string): InfoItemProps =>
		useMemo(() => ({
			label,
			text: value || "-",
		}), [label, value])
	const useText = (text?: string): string => useMemo(() => text ?? "", [text])
	
	return {
		actors: useInfo("Actors", movie?.Actors),
		director: useInfo("Director", movie?.Director),
		imdb: useInfo("IMDB", movie?.imdbRating === "N/A"
			? movie.imdbRating
			: (movie?.imdbRating ?? "") + "(" + (movie?.imdbVotes ?? "") + ")"
		),
		rated: useInfo("Rated", movie?.Rated),
		ratings: undefined,
		released: useInfo("Released", movie?.Released),
		runtime: useInfo("Runtime", movie?.Runtime),
		navigationTitle: useText(movie?.Title),
		title: useText((movie?.Title ?? "") + (movie?.Year ?? "")),
		genre: useMemo(() => movie?.Genre ? ({
			labels: movie.Genre.split(",")
		}) : undefined, [movie?.Genre]),
		rating: useMemo(() => parseRating(movie?.imdbRating), [movie]),
		plot: useMemo(() => movie?.Plot, [movie]),
		loadData,
		showLoader,
		
	}
}

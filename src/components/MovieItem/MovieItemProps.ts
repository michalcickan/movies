import { SearchMovieItem } from "src/api"
import { PersistentMovie } from "src/storage/models/persistentMovie"

type  OnToggleFavourite = (isFavourite: boolean) => void
type OnItemPress = () => void

export interface MovieItemProps {
	title: string,
	year: string,
	imdbID: string,
	type: string,
	poster: string,
	onToggleFavourite?: OnToggleFavourite
	initialFavourite?: boolean
	onItemPress?: OnItemPress
}

export const convertMovieToProps = (
	movie: SearchMovieItem,
	onToggleFavourite: OnToggleFavourite,
	initialFavourite?: boolean,
	onItemPress?: OnItemPress
): MovieItemProps => ({
	title: movie.Title,
	year: movie.Year,
	imdbID: movie.imdbID,
	type: movie.Type,
	poster: movie.Poster,
	onToggleFavourite,
	initialFavourite,
	onItemPress,
})

export const convertPersistentMovieToProps = (
	movie: PersistentMovie,
	onToggleFavourite: OnToggleFavourite,
	initialFavourite?: boolean,
	onItemPress?: OnItemPress
): MovieItemProps => ({
	...movie,
	onToggleFavourite,
	initialFavourite,
	onItemPress,
})

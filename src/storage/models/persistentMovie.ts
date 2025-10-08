import { convertFromAPIGenreType, PersistentGenreType } from "src/storage/models/persistentGenreType"
import { SearchMovieItem } from "src/api"

export interface PersistentMovie {
	/** The title of the media. */
	title: string
	/** The release year or range of years for the media. */
	year: string
	/** The IMDb unique identifier. */
	imdbID: string
	/** The type of media (e.g., "movie", "series"). */
	type: PersistentGenreType
	/** A URL to the poster image. */
	poster: string
}

// export const convertFromAPIMovie = (movie: Movie): PersistentMovie => ({
// 	// ...movie,
// 	Title: movie.Title,
// 	Year: movie.Year,
// 	imdbID: movie.imdbID,
// 	Type: convertFromAPIGenreType(movie.Type),
// 	Poster: movie.Poster
// })

export const convertFromAPISearchMovieItem = (movie: SearchMovieItem): PersistentMovie => ({
	// ...movie,
	title: movie.Title,
	year: movie.Year,
	imdbID: movie.imdbID,
	type: convertFromAPIGenreType(movie.Type),
	poster: movie.Poster
})

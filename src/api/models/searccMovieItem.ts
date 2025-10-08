import { GenreType } from "src/api/models/genreType"

export interface SearchMovieItem {
	/** The title of the media. */
	Title: string
	/** The release year or range of years for the media. */
	Year: string
	/** The IMDb unique identifier. */
	imdbID: string
	/** The type of media (e.g., "movie", "series"). */
	Type: GenreType
	/** A URL to the poster image. */
	Poster: string
}

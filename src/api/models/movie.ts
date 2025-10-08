import { Rating } from "./rating"
import { ResponseStatus } from "src/api/models/responseStatus"
import { GenreType } from "src/api/models/genreType"

export interface Movie {
	/** The title of the media. */
	Title?: string
	/** The release year. */
	Year?: string
	/** The MPAA or similar rating (e.g., "PG-13"). */
	Rated?: string
	/** The full release date. */
	Released?: string
	/** The running time. */
	Runtime?: string
	/** The genre(s), usually comma-separated. */
	Genre?: string
	/** The director(s), usually comma-separated. */
	Director?: string
	/** The writer(s), usually comma-separated. */
	Writer?: string
	/** The main actors, usually comma-separated. */
	Actors?: string
	/** A short summary of the plot. */
	Plot?: string
	/** The language(s) spoken. */
	Language?: string
	/** The country/countries of origin. */
	Country?: string
	/** Information about awards won/nominated for. */
	Awards?: string
	/** A URL to the poster image. */
	Poster?: string
	/** An array of professional ratings. */
	Ratings?: Rating[]
	/** The Metacritic score (as a string). */
	Metascore?: string
	/** The IMDb rating (e.g., "8.2"). */
	imdbRating?: string
	/** The number of IMDb votes (comma-formatted string). */
	imdbVotes?: string
	/** The IMDb unique identifier. */
	imdbID?: string
	/** The type of media (e.g., "movie", "series"). */
	Type?: GenreType
	/** DVD release date (often "N/A"). */
	DVD?: string
	/** Box office gross (often "N/A" or a dollar amount string). */
	BoxOffice?: string
	/** Production company (often "N/A"). */
	Production?: string
	/** Official website (often "N/A"). */
	Website?: string
	/** Indicates if the response was successful ("True" or "False"). */
	Response: ResponseStatus
}

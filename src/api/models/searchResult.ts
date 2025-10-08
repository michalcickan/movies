import { ResponseStatus } from "src/api/models/responseStatus"

export interface SearchResult<T> {
	/** An array of search result items. */
	Search: T[]
	/** The total number of results found. */
	totalResults: string
	/** Indicates if the response was successful. */
	Response: ResponseStatus
}

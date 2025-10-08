import { Movie, SearchMovieItem, SearchResult } from "../models"
import baseFetch, { QueryParamName } from "src/api/baseFetch"

export const searchMovies = (query?: string): Promise<SearchResult<SearchMovieItem>> => baseFetch({
	[QueryParamName.Query]: query
})

export const fetchMovieDetail = (id: string): Promise<Movie> => baseFetch({
	[QueryParamName.Id]: id
})

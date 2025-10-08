import { PersistentMovie } from "src/storage/models/persistentMovie"
import { readStorageObject, storeObject } from "src/storage/storageHelpers"

const kFavouriteMoviesKey = "kFavouriteMoviesKey"
export const storeFavouriteMovie = async (movie: PersistentMovie): Promise<void> => {
	const movies = await getFavouriteMovies()
	const index = movies.findIndex((storedMovie) =>
		storedMovie.imdbID === movie.imdbID)
	if (index > -1) {
		console.log("inserting")
		movies[index] = movie
	} else {
		console.log("appending")
		movies.push(movie)
	}
	await storeObject(kFavouriteMoviesKey, movies)
}

export const removeFavouriteMovie = async (imdbID: string) => {
	const movies = await getFavouriteMovies()
	if (movies.length === 0) return
	const updatedArray = movies.filter(storedMovie => storedMovie.imdbID !== imdbID)
	if (updatedArray.length === movies.length) return
	await storeObject(kFavouriteMoviesKey, updatedArray)
}

export const getFavouriteMovies = (): Promise<Array<PersistentMovie>> =>
	readStorageObject<Array<PersistentMovie>>(kFavouriteMoviesKey).then((value) => value ?? [])

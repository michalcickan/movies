import { GenreType } from "src/api/models/genreType"

export enum PersistentGenreType {
	Movie = "movie",
	Series = "series"
}

// Keep it this way, because if API naming is changed it can break the storage
export const convertFromAPIGenreType = (genreType: GenreType): PersistentGenreType => {
	switch (genreType) {
		case GenreType.Movie:
			return PersistentGenreType.Movie
		case GenreType.Series:
			return PersistentGenreType.Series
	}
}

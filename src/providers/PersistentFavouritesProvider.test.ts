import { act, renderHook } from '@testing-library/react-native'
import { PersistentFavouritesProvider, usePersistentFavourites, } from './PersistentFavouritesProvider'
import { PersistentMovie } from 'src/storage/models/persistentMovie'
import { getFavouriteMovies, removeFavouriteMovie, storeFavouriteMovie, } from 'src/storage/movieStorage'
import { PersistentGenreType } from "src/storage/models/persistentGenreType"

// -----------------------------
// Mock dependencies
// -----------------------------
jest.mock('src/storage/movieStorage', () => ({
	getFavouriteMovies: jest.fn<Promise<PersistentMovie[]>, []>(),
	storeFavouriteMovie: jest.fn<Promise<void>, [PersistentMovie]>(),
	removeFavouriteMovie: jest.fn<Promise<void>, [string]>(),
}))

const mockGetFavouriteMovies = getFavouriteMovies as jest.Mock
const mockStoreFavouriteMovie = storeFavouriteMovie as jest.Mock
const mockRemoveFavouriteMovie = removeFavouriteMovie as jest.Mock

const wrapper = ({ children }: { children: any }) =>
	PersistentFavouritesProvider({ children })

describe('PersistentFavouritesProvider', () => {
	beforeEach(() => {
		jest.clearAllMocks()
	})
	
	it('initially loads movies from storage', async () => {
		const fakeMovies: PersistentMovie[] = [makeMovieMock('1', 'Movie 1', PersistentGenreType.Movie)]
		mockGetFavouriteMovies.mockResolvedValueOnce(fakeMovies)
		
		const { result } = renderHook(() => usePersistentFavourites(), { wrapper })
		
		expect(result.current.movies).toEqual([]) // initial state
		
		await act(async () => {
			// flush useEffect
			await Promise.resolve()
		})
		
		expect(result.current.movies).toEqual(fakeMovies)
	})
	
	it('adds a movie as favourite', async () => {
		mockGetFavouriteMovies.mockResolvedValueOnce([])
		const movie = makeMovieMock(
			'2',
			'Movie 2',
			PersistentGenreType.Movie,
		)
		const { result } = renderHook(() => usePersistentFavourites(), { wrapper })
		
		await act(async () => {
			await Promise.resolve() // flush initial useEffect
		})
		
		mockStoreFavouriteMovie.mockResolvedValueOnce(async (_movie: PersistentMovie) => {
		})
		mockGetFavouriteMovies.mockResolvedValueOnce([movie])
		
		await act(async () => {
			await result.current.updateMovie(movie, true)
		})
		
		expect(mockStoreFavouriteMovie).toHaveBeenCalledWith(movie)
		expect(result.current.movies).toEqual([movie])
		expect(result.current.isFavourite(movie.imdbID)).toBe(true)
	})
	
	it('removes a movie from favourites', async () => {
		const movie = makeMovieMock(
			'3',
			'Movie 3',
			PersistentGenreType.Movie,
		)
		mockGetFavouriteMovies.mockResolvedValueOnce([movie])
		
		const { result } = renderHook(() => usePersistentFavourites(), { wrapper })
		
		await act(async () => {
			await Promise.resolve() // flush initial useEffect
		})
		
		mockRemoveFavouriteMovie.mockResolvedValueOnce(async (_movie: PersistentMovie) => {
		})
		mockGetFavouriteMovies.mockResolvedValueOnce([])
		
		await act(async () => {
			await result.current.updateMovie(movie, false)
		})
		
		expect(mockRemoveFavouriteMovie).toHaveBeenCalledWith(movie.imdbID)
		expect(result.current.movies).toEqual([])
		expect(result.current.isFavourite(movie.imdbID)).toBe(false)
	})
	
	it('isFavourite returns correct value', async () => {
		const movie = makeMovieMock(
			'4',
			'Movie 4',
			PersistentGenreType.Movie,
		)
		mockGetFavouriteMovies.mockResolvedValueOnce([movie])
		
		const { result } = renderHook(() => usePersistentFavourites(), { wrapper })
		
		await act(async () => {
			await Promise.resolve() // flush initial useEffect
		})
		
		expect(result.current.isFavourite('4')).toBe(true)
		expect(result.current.isFavourite('non-existent')).toBe(false)
	})
})

const makeMovieMock = (imdbId: string, title: string, type: PersistentGenreType) => ({
	Poster: "",
	Type: type,
	Year: "",
	imdbID: imdbId,
	Title: title
})

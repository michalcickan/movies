import { act, renderHook } from '@testing-library/react-native'
import { homeViewModel, HomeViewModel } from 'src/navigation/screens/Home/homeViewModel'
import { GenreType, SearchMovieItem } from 'src/api'

// -----------------------------
// Mock dependencies
// -----------------------------
const mockGetMovies = jest.fn<Promise<{ Search: SearchMovieItem[] }>, [string]>()
const mockShowSnackbar = jest.fn()
const mockUpdateMovie = jest.fn<Promise<void>, [any, boolean]>()
const mockIsFavourite = jest.fn(() => false)

jest.mock('src/navigation/screens/Home/HomeServiceProvider', () => ({
	useHomeService: () => ({
		getMovies: mockGetMovies,
	}),
}))

jest.mock('src/providers/RouterProvider', () => ({
	useRouter: () => ({
		showSnackbar: mockShowSnackbar,
	}),
}))

jest.mock('src/providers/PersistentFavouritesProvider', () => ({
	usePersistentFavourites: () => ({
		updateMovie: mockUpdateMovie,
		isFavourite: mockIsFavourite,
		movies: [],
	}),
}))

// -----------------------------
// Tests
// -----------------------------
describe('homeViewModel', () => {
	beforeAll(() => {
		jest.useFakeTimers() // for the setTimeout in useEffect
	})
	
	afterAll(() => {
		jest.useRealTimers()
	})
	
	beforeEach(() => {
		jest.clearAllMocks()
	})
	
	it('initial state', () => {
		const { result } = renderHook<HomeViewModel, void>(() => homeViewModel())
		
		expect(result.current.query).toBe('')
		expect(result.current.showLoader).toBe(false)
		expect(result.current.movies).toEqual([])
		expect(result.current.emptyPlaceholder).toBe(
			'Type at least 3 chars in order to find something'
		)
	})
	
	it('updateQuery updates the query', () => {
		const { result } = renderHook<HomeViewModel, void>(() => homeViewModel())
		
		act(() => result.current.updateQuery('Avengers'))
		
		expect(result.current.query).toBe('Avengers')
	})
	
	it('does not call service if query is less than 3 chars', () => {
		const { result } = renderHook<HomeViewModel, void>(() => homeViewModel())
		
		act(() => result.current.updateQuery('AB'))
		
		jest.runAllTimers()
		
		expect(mockGetMovies).not.toHaveBeenCalled()
	})
	
	it('calls service and sets movies when query >= 3 chars', async () => {
		const fakeMovies: SearchMovieItem[] = [
			{ imdbID: '1', Title: 'Avengers', Year: '2012', Type: GenreType.Movie, Poster: 'url' },
		]
		mockGetMovies.mockResolvedValueOnce({ Search: fakeMovies })
		
		const { result } = renderHook<HomeViewModel, void>(() => homeViewModel())
		
		act(() => result.current.updateQuery('Avengers'))
		
		act(() => {
			jest.advanceTimersByTime(400)
		})
		
		await act(async () => {
			await Promise.resolve()      // flush microtasks from loadData
			await Promise.resolve()      // flush nested state updates
		})
		
		expect(mockGetMovies).toHaveBeenCalledWith('Avengers')
		expect(result.current.movies.length).toBe(1)
	})
	
	it('updates emptyPlaceholder after searching', async () => {
		mockGetMovies.mockResolvedValueOnce({ Search: [] })
		
		const { result } = renderHook<HomeViewModel, void>(() => homeViewModel())
		
		// Wrap the async update in act
		await act(async () => {
			result.current.updateQuery('Avengers')
			// flush all timers for debounced/throttled calls if any
			jest.runAllTimers()
		})
		
		expect(result.current.emptyPlaceholder).toBe("We didn't find anything with this name")
	})
})

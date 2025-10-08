import { act, renderHook } from '@testing-library/react-native'
import { movieDetailViewModel } from 'src/navigation/screens/MovieDetail/movieDetailViewModel'
import { Movie, ResponseStatus } from 'src/api'
import { RouteProp } from '@react-navigation/core'
import { ScreenNames } from "src/navigation/screenNames"

const mockUseRoute = jest.fn()
const mockUseRouter = jest.fn()
const mockUseMovieDetailService = jest.fn()
const mockParseRating = jest.fn()

jest.mock('@react-navigation/core', () => ({
	useRoute: () => mockUseRoute(),
}))

jest.mock('src/providers/RouterProvider', () => ({
	useRouter: () => mockUseRouter(),
}))

jest.mock('src/navigation/screens/MovieDetail/MovieDetailServiceProvider', () => ({
	useMovieDetailService: () => mockUseMovieDetailService(),
}))

jest.mock('src/utils/ratingUtils', () => ({
	parseRating: (...args: any[]) => mockParseRating(...args),
}))

const mockShowMovieDetail = jest.fn()
const mockShowSnackbar = jest.fn()
const mockGetMovie = jest.fn<Promise<Movie>, [string]>()

const mockRouteParams: RouteProp<
	Record<string, { movieId: string }>,
	string
> = {
	key: 'mock-key',
	name: ScreenNames.MovieDetail,
	params: { movieId: 'tt0111161' },
}

describe('movieDetailViewModel', () => {
	beforeEach(() => {
		jest.clearAllMocks()
		
		mockUseRoute.mockReturnValue(mockRouteParams)
		mockUseRouter.mockReturnValue({
			showMovieDetail: mockShowMovieDetail,
			showSnackbar: mockShowSnackbar,
		})
		mockUseMovieDetailService.mockReturnValue({ getMovie: mockGetMovie })
		mockParseRating.mockReturnValue({ rating: 5, totalNumber: 0 })
	})
	
	it('returns initial state correctly', () => {
		const { result } = renderHook(() => movieDetailViewModel())
		
		expect(result.current.showLoader).toBe(false)
		expect(result.current.navigationTitle).toBe('')
		expect(result.current.genre).toBeUndefined()
		expect(typeof result.current.loadData).toBe('function')
	})
	
	it('successfully loads movie data and sets computed fields', async () => {
		const movie = makeMockMovie()
		mockGetMovie.mockResolvedValueOnce(movie)
		
		const { result } = renderHook(() => movieDetailViewModel())
		
		await act(async () => {
			await result.current.loadData()
		})
		
		expect(mockGetMovie).toHaveBeenCalledWith('tt0111161')
		expect(result.current.showLoader).toBe(false)
		expect(result.current.plot).toBe(movie.Plot)
		expect(result.current.genre?.labels).toEqual(['Action', 'Adventure', 'Sci-Fi'])
		expect(mockParseRating).toHaveBeenCalledWith('8.8')
		
		expect(result.current.imdb?.text).toBe('8.8(2,000,000)')
		expect(result.current.runtime?.text).toBe('148 min')
		expect(result.current.navigationTitle).toBe('Inception')
		expect(result.current.title).toBe('Inception2010')
	})
	
	it('handles imdbRating === "N/A" correctly', async () => {
		const movie = { ...makeMockMovie(), imdbRating: 'N/A' }
		mockGetMovie.mockResolvedValueOnce(movie)
		
		const { result } = renderHook(() => movieDetailViewModel())
		
		await act(async () => {
			await result.current.loadData()
		})
		
		expect(result.current.imdb?.text).toBe('N/A')
	})
	
	it('shows snackbar and hides loader on fetch error', async () => {
		const error = new Error('Network error')
		mockGetMovie.mockRejectedValueOnce(error)
		
		const { result } = renderHook(() => movieDetailViewModel())
		
		await act(async () => {
			await result.current.loadData()
		})
		
		expect(mockShowSnackbar).toHaveBeenCalledWith('Network error')
		expect(result.current.showLoader).toBe(false)
	})
	
	it('sets loader true during fetch and false afterward', async () => {
		const movie = makeMockMovie()
		let resolveMovie: (m: Movie) => void = () => {
		}
		mockGetMovie.mockImplementation(
			() =>
				new Promise<Movie>((resolve) => {
					resolveMovie = resolve
				})
		)
		
		const { result } = renderHook(() => movieDetailViewModel())
		
		act(() => {
			result.current.loadData()
		})
		
		expect(result.current.showLoader).toBe(true)
		
		await act(async () => {
			resolveMovie(movie)
			await Promise.resolve()
		})
		
		expect(result.current.showLoader).toBe(false)
	})
})

const makeMockMovie = (): Movie => ({
	Title: 'Inception',
	Year: '2010',
	Genre: 'Action,Adventure,Sci-Fi',
	Plot: 'A mind-bending thriller',
	Rated: 'PG-13',
	Runtime: '148 min',
	Released: '2010-07-16',
	Director: 'Christopher Nolan',
	Actors: 'Leonardo DiCaprio, Joseph Gordon-Levitt',
	imdbRating: '8.8',
	imdbVotes: '2,000,000',
	imdbID: 'tt1375666',
	Poster: 'poster_url',
	Response: ResponseStatus.Success,
})

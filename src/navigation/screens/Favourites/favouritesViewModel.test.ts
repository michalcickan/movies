import { act, renderHook } from '@testing-library/react-native'
import { favouritesViewModel } from 'src/navigation/screens/Favourites/favouritesViewModel'
import { convertPersistentMovieToProps, MovieItemProps } from 'src/components/MovieItem/MovieItemProps'
import { usePersistentFavourites } from 'src/providers/PersistentFavouritesProvider'
import { useRouter } from 'src/providers/RouterProvider'
import { PersistentMovie } from 'src/storage/models/persistentMovie'
import { PersistentGenreType } from "src/storage/models/persistentGenreType"

const mockUpdateMovie = jest.fn<Promise<void>, [PersistentMovie, boolean]>()
const mockShowSnackbar = jest.fn()
const mockShowMovieDetail = jest.fn()

jest.mock('src/components/MovieItem/MovieItemProps', () => ({
	convertPersistentMovieToProps: jest.fn(),
}))

jest.mock('src/providers/PersistentFavouritesProvider', () => ({
	usePersistentFavourites: jest.fn(),
}))

jest.mock('src/providers/RouterProvider', () => ({
	useRouter: jest.fn(),
}))

const mockedUsePersistentFavourites = usePersistentFavourites as jest.Mock
const mockedConvertPersistentMovieToProps = convertPersistentMovieToProps as jest.Mock
const mockeduseRouter = useRouter as jest.Mock

describe('favouritesViewModel', () => {
	beforeEach(() => {
		jest.clearAllMocks()
		mockeduseRouter.mockReturnValue({
			showSnackbar: mockShowSnackbar,
			showMovieDetail: mockShowMovieDetail,
		})
	})
	
	it('initial state is correct', () => {
		mockedUsePersistentFavourites.mockReturnValue({
			movies: [],
			updateMovie: mockUpdateMovie,
		})
		
		const { result } = renderHook(() => favouritesViewModel())
		
		expect(result.current.showLoader).toBe(false)
		expect(result.current.movies).toEqual([])
		expect(result.current.emptyPlaceholder).toBe(
			"You don't have any favourites. Search for some for yourself and add it"
		)
	})
	
	it('converts favourite movies to MovieItemProps', () => {
		const mockMovie = { imdbID: '1', Title: 'Avengers' }
		const fakeConverted: MovieItemProps = { imdbID: '1', title: 'Avengers' } as any
		
		mockedUsePersistentFavourites.mockReturnValue({
			movies: [mockMovie],
			updateMovie: mockUpdateMovie,
		})
		mockedConvertPersistentMovieToProps.mockReturnValue(fakeConverted)
		
		const { result } = renderHook(() => favouritesViewModel())
		
		expect(mockedConvertPersistentMovieToProps).toHaveBeenCalledTimes(1)
		expect(mockedConvertPersistentMovieToProps).toHaveBeenCalledWith(
			mockMovie,
			expect.any(Function),
			true,
			expect.any(Function)
		)
		expect(result.current.movies).toEqual([fakeConverted])
	})
	
	it('calls updateMovie successfully when favourite toggled', async () => {
		const mockMovie = makeMovieMock('2', 'Batman')
		mockedUsePersistentFavourites.mockReturnValue({
			movies: [mockMovie],
			updateMovie: mockUpdateMovie,
		})
		mockedConvertPersistentMovieToProps.mockImplementation((_m, onFav) => {
			onFav(true)
			return { imdbID: '2', title: 'Batman' } as any
		})
		
		renderHook(() => favouritesViewModel())
		
		await act(async () => {
			await Promise.resolve()
		})
		
		expect(mockUpdateMovie).toHaveBeenCalledWith(mockMovie, true)
		expect(mockShowSnackbar).not.toHaveBeenCalled()
	})
	
	it('shows snackbar if updateMovie throws error', async () => {
		const mockMovie = makeMovieMock('3', 'Spiderman')
		const error = new Error('Failed to update')
		
		mockedUsePersistentFavourites.mockReturnValue({
			movies: [mockMovie],
			updateMovie: jest.fn(async () => {
				throw error
			}),
		})
		
		let onFavCallback: (fav: boolean) => Promise<void> = async () => {
		}
		
		mockedConvertPersistentMovieToProps.mockImplementation((_m, onFav) => {
			onFavCallback = onFav
			return { imdbID: '3', title: 'Spiderman' } as any
		})
		
		renderHook(() => favouritesViewModel())
		
		await act(async () => {
			await onFavCallback(true)
		})
		
		expect(mockShowSnackbar).toHaveBeenCalledWith('Failed to update')
	})
	
	it('calls router.showMovieDetail when detail callback is triggered', () => {
		const mockMovie = makeMovieMock('5', 'Iron Man')
		let onDetailCallback: () => void = () => {
		}
		
		mockedUsePersistentFavourites.mockReturnValue({
			movies: [mockMovie],
			updateMovie: mockUpdateMovie,
		})
		
		mockedConvertPersistentMovieToProps.mockImplementation((_m, _onFav, _isFav, onDetail) => {
			onDetailCallback = onDetail
			return { imdbID: '5', title: 'Iron Man' } as any
		})
		
		renderHook(() => favouritesViewModel())
		
		act(() => {
			onDetailCallback()
		})
		
		expect(mockShowMovieDetail).toHaveBeenCalledWith('5')
	})
})

const makeMovieMock = (imdbId: string, title: string, type?: PersistentGenreType): PersistentMovie => ({
	poster: "",
	type: type ?? PersistentGenreType.Movie,
	year: "",
	imdbID: imdbId,
	title: title
})

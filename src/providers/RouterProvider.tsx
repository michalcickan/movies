import { NavigationProp, useNavigation } from '@react-navigation/native'
import { AppSnackBarProvider, useAppSnackBar } from "src/providers/AppSnackBarProvider"
import { ScreenNames } from "src/navigation/screenNames"

export interface Router extends AppSnackBarProvider {
	showMovieDetail(movieId: string): void
}

const createRouter = (
	snackBar?: AppSnackBarProvider,
	navigator?: NavigationProp<any>,
): Router => ({
	showMovieDetail: (movieId: string) => {
		navigator?.navigate(ScreenNames.MovieDetail, {
			movieId
		})
	},
	showSnackbar(text: string) {
		snackBar?.showSnackbar(text)
	}
})

export const useRouter = (): Router =>
	createRouter(useAppSnackBar(), useNavigation())

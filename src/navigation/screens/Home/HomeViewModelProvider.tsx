import { createContext, FC, ReactNode, useContext } from "react"
import { homeViewModel, HomeViewModel } from "src/navigation/screens/Home/homeViewModel"

const HomeViewModelContext = createContext<HomeViewModel>({
	loadData(): void {
	},
	emptyPlaceholder: "",
	updateQuery(query: string): void {
	},
	movies: [],
	showLoader: false,
	query: ""
	
})

interface HomeViewModelProviderProps {
	children: ReactNode
}

export const HomeViewModelProvider: FC<HomeViewModelProviderProps> = ({ children }) => {
	return <HomeViewModelContext.Provider value={ homeViewModel() }>
		{ children }
	</HomeViewModelContext.Provider>
}

export const userHomeViewModel = () => useContext(HomeViewModelContext)

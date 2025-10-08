import { Snackbar } from 'react-native-paper'
import { createContext, FC, useCallback, useContext, useState } from "react"

export interface AppSnackBarProvider {
	showSnackbar(text: string): void
}

const AppSnackBarContext = createContext<AppSnackBarProvider>({
	showSnackbar: () => {
	},
})

export const useAppSnackBar = () => useContext(AppSnackBarContext)

export const AppSnackBarProvider: FC<ProviderProps> = ({ children }) => {
	const [visible, setVisible] = useState(false)
	const [message, setMessage] = useState('')
	
	const showSnackbar = useCallback((text: string) => {
		setMessage(text)
		setVisible(true)
	}, [])
	
	const onDismissSnackBar = () => setVisible(false)
	
	return (
		<AppSnackBarContext.Provider value={ { showSnackbar } }>
			{ children }
			<Snackbar
				visible={ visible }
				onDismiss={ onDismissSnackBar }
				action={ {
					label: 'Close',
					onPress: onDismissSnackBar,
				} }
			>
				{ message }
			</Snackbar>
		</AppSnackBarContext.Provider>
	)
}

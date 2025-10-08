import { Searchbar } from "react-native-paper"
import { SafeAreaView } from "react-native-safe-area-context"
import { NavigationBarContainer } from "src/components/Container"

interface NavigationBarSearchBarProps {
	query: string
	updateQuery: (text: string) => void
}

export const NavigationBarSearchBar = ({ query, updateQuery }: NavigationBarSearchBarProps) =>
	<NavigationBarContainer>
		<SafeAreaView edges={ ["top", "left", "right"] }>
			<Searchbar
				placeholder="Search movies..."
				onChangeText={ updateQuery }
				value={ query }
			/>
		</SafeAreaView>
	</NavigationBarContainer>
 

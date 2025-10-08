import { PageContainer } from "src/components/PageContainer"
import { useEffect } from "react"
import { MovieItem } from "src/components/MovieItem/MovieItem"
import { AppFlatList } from "src/components/FlatList"
import { ActivityIndicator } from "react-native-paper"
import { useMovieListViewModel } from "src/components/MovieListPage/MovieListViewModelProvider"
import { Container } from "src/components/Container"
import { Heading } from "src/components/Typography"

export function MoviesListPage() {
	const {
		loadData,
		movies,
		showLoader,
		emptyPlaceholder, onEndReached
	} = useMovieListViewModel()
	
	useEffect(() => {
		loadData()
	}, [])
	
	return (
		<PageContainer>
			{ showLoader && <ActivityIndicator /> }
			{ !showLoader && movies.length > 0 && <AppFlatList
                data={ movies }
                keyExtractor={ (item) => item.imdbID }
                renderItem={ ({ item }) => (
					<MovieItem { ...item } />
				) }
                showsVerticalScrollIndicator={ false }
                contentContainerStyle={ { paddingBottom: 16, alignItems: "stretch" } }
                onEndReached={ onEndReached }
            /> }
			{ !showLoader && movies.length === 0 && <Container><Heading>{ emptyPlaceholder }</Heading></Container> }
		</PageContainer>
	)
}

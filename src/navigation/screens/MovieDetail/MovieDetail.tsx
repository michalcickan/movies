import { useNavigation } from "@react-navigation/native"
import React, { useEffect } from "react"
import { useMovieDetailViewModel } from "./MovieDetailViewModelProvider"
import { ScrollablePageContainer } from "src/components/PageContainer"
import { ActivityIndicator, Card } from "react-native-paper"
import { Row, WrappedRow } from "src/components/Row"
import { BodyText, Heading } from "src/components/Typography"
import { Poster } from "src/components/Poster"
import { Chips } from "src/components/Chips"
import { InfoItem } from "src/components/InfoItem"
import { Container } from "src/components/Container"
import { Rating } from "src/components/Rating"

export const MovieDetail = () => {
	const navigation = useNavigation()
	const {
		loadData,
		showLoader,
		title,
		rated,
		runtime,
		released,
		director,
		actors,
		imdb,
		ratings,
		plot,
		poster,
		navigationTitle,
		genre,
		rating,
	} = useMovieDetailViewModel()
	
	useEffect(() => {
		loadData()
	}, [])
	
	useEffect(() => {
		navigation.setOptions({ title: navigationTitle })
	}, [navigationTitle])
	
	return (
		<ScrollablePageContainer>
			{ showLoader && <ActivityIndicator /> }
			{ !showLoader && (
				<Container>
					<WrappedRow>
						<Poster source={ { uri: poster } } />
						<BodyText style={ { marginTop: 12 } }>{ plot }</BodyText>
					</WrappedRow>
					
					<Heading marginTop={ 16 }>{ title }</Heading>
					{ genre && <Chips { ...genre } /> }
					
					<Card>
						<Card.Content>
							<Row>
								{ rated && <InfoItem { ...rated } /> }
								{ runtime && <InfoItem { ...runtime } /> }
								{ released && <InfoItem { ...released } /> }
							</Row>
							
							<Row>{ director && <InfoItem { ...director } /> }</Row>
							<Row>{ actors && <InfoItem { ...actors } /> }</Row>
							<Row>
								{ imdb && <InfoItem { ...imdb } /> }
								{ rating && <Rating { ...rating } /> }
							</Row>
							{ ratings && ratings.length > 0 && (
								<Container>
									<Heading>Ratings:</Heading>
									{ ratings.map(({ label, text }, index) => (
										<Card key={ index } style={ { marginTop: 8 } }>
											<Card.Content>
												<BodyText>{ label }</BodyText>
												<BodyText>{ text }</BodyText>
											</Card.Content>
										</Card>
									)) }
								</Container>
							) }
						</Card.Content>
					</Card>
				</Container>
			) }
		</ScrollablePageContainer>
	)
}

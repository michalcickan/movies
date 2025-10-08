import React, { useState } from "react"
import styled from "styled-components/native"
import { useTheme } from "react-native-paper"
import { MovieItemProps } from "src/components/MovieItem/MovieItemProps"
import { BodyText, Heading } from "src/components/Typography"
import { ListItemWrapper } from "src/components/ListItemWrapper"
import { FavouriteButton } from "src/components/Buttons"
import { Poster } from "src/components/Poster"
import { Row } from "src/components/Row"
import { Container } from "src/components/Container"
import { TouchableOpacity } from "react-native"

export const MovieItem: React.FC<MovieItemProps> = ({
	title,
	year,
	type,
	poster,
	onToggleFavourite,
	initialFavourite = false,
	onItemPress,
}) => {
	const [isFavourite, setIsFavourite] = useState(initialFavourite)
	const theme = useTheme()
	
	const handleToggleFavourite = () => {
		const newValue = !isFavourite
		setIsFavourite(newValue)
		onToggleFavourite?.(newValue)
	}
	
	return (
		<TouchableOpacity onPress={ onItemPress }>
			<ListItemWrapper>
				<Row>
					{ poster && poster.length > 0 && <Poster
                        source={ { uri: poster } }
                        resizeMode="cover"
						// onError={ (error) => console.error("Image failed to load:", error.nativeEvent.error) }
                    /> }
					<Container margin={ "0 10px" } flex={ 1 }>
						<HeaderRow>
							<Heading numberOfLines={ 2 } flex={ 1 }>{ title }</Heading>
							<FavouriteButton
								icon={ isFavourite ? "heart" : "heart-outline" }
								iconColor={ isFavourite ? theme.colors.error : theme.colors.outline }
								onPress={ handleToggleFavourite }
							/>
						</HeaderRow>
						<BodyText>
							{ year } • { type }
						</BodyText>
					</Container>
				</Row>
			</ListItemWrapper>
		</TouchableOpacity>
	)
}

const HeaderRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`



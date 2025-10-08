import React from 'react'
import { Rating as NativeRating } from 'react-native-ratings'

export interface RatingProps {
	rating: number
	totalNumber?: number
}

export const Rating = ({ rating, totalNumber = 5 }: RatingProps) => {
	console.log("Rating", { rating, totalNumber })
	return (
		<NativeRating
			ratingCount={ totalNumber }
			readonly={ true }
			startingValue={ rating }
			imageSize={ 20 }
		/>
	)
}

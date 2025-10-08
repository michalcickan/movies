import { RatingProps } from "src/components/Rating"

export const parseRating = (rating?: string): RatingProps | undefined => {
	if (!rating || rating === "N/A") return
	const parsed = rating.split("/")
	return {
		rating: tryParse(parsed[0]),
		totalNumber: tryParse(parsed[1], 10)
	}
}

const tryParse = (value?: string, fallbackValue = 0): number => {
	if (value === undefined || value === null) return fallbackValue
	const parsed = parseFloat(value)
	return isNaN(parsed) ? fallbackValue : parsed
}

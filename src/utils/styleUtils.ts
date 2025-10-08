type CssValue = string | number
export const makePadding = ({ padding }: {
	padding?: CssValue
}) => (isValidNumber(padding) ? `${ padding }px` : padding || "16px")

export const makeMargin = ({ margin }: {
	margin?: CssValue
}) => margin && `margin: ${ isValidNumber(margin) ? margin + "px" : margin }`

export const makeFlex = ({ flex }: { flex?: CssValue }) => isValidNumber(flex)
	? `flex: ${ flex }`
	: undefined

const isValidNumber = (value?: CssValue) =>
	value !== undefined && typeof value === "number"

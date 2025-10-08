export enum QueryParamName {
	Id = "i",
	Query = "s"
}

const baseFetch = async <T>(queryParams?: Partial<Record<QueryParamName, any>>): Promise<T> => {
	const url = `${ process.env.API_URL }?${ makeQueryParameters(queryParams) }`
	console.log(url)
	const response = await fetch(url)
	return response.json()
}

export const makeQueryParameters = (
	queryParams?: Partial<Record<QueryParamName, any>>
): string => {
	let finalQueryParameters = `apikey=${ process.env.API_KEY }`
	if (!queryParams) return finalQueryParameters
	
	for (const [key, value] of Object.entries(queryParams)) {
		if (value !== undefined && value !== null) {
			finalQueryParameters += `&${ key }=${ encodeURIComponent(String(value)) }`
		}
	}
	
	return finalQueryParameters
}

export default baseFetch

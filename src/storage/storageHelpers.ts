import AsyncStorage from '@react-native-async-storage/async-storage'
export const readStorageObject = async <T>(key: string): Promise<T | null> => {
	const jsonValue = await AsyncStorage.getItem(key)
	return jsonValue != null ? JSON.parse(jsonValue) : null
}

export const storeObject = async (key: string, value: Object) => {
	const jsonValue = JSON.stringify(value)
	await AsyncStorage.setItem(key, jsonValue)
}

import styled from "styled-components/native"
import { FlatList, FlatListProps } from "react-native"

// T is the type of the items in the list
export const AppFlatList = styled(
	FlatList as new <T>() => FlatList<T>
)<FlatListProps<any>>`
  width: 100%;
`

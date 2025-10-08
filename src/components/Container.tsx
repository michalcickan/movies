import styled from "styled-components/native";
import { MD3Theme } from "react-native-paper"
import { makeFlex, makeMargin } from "src/utils/styleUtils"

interface ContainerProps {
	color?: string
	margin?: string | number
	theme?: MD3Theme
	flex?: number
}

export const Container = styled.View<ContainerProps>`
  justify-content: flex-start;
  background-color: ${ ({ color }) => color || "transparent" };
  ${ makeMargin };
  ${ makeFlex };
`
export const NavigationBarContainer = styled.View<ContainerProps>`
  padding: 10px 10px;
  justify-content: flex-start;
  background-color: ${ ({ theme }) => theme.colors.surface };
`

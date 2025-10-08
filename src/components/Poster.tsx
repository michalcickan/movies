import styled from "styled-components/native"
import { MD3Theme } from "react-native-paper"

interface PosterProps {
	theme?: MD3Theme
	margin?: string
}

export const Poster = styled.Image<PosterProps>`
  width: 110px;
  height: 160px;
  border-radius: 16px;
  background-color: ${ ({ theme }) => theme.colors?.onSurface };
  ${ ({ margin }) => margin !== undefined && `margin: ${ margin };` }
`

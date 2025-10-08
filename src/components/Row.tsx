import styled from "styled-components/native"
import { makePadding } from "src/utils/styleUtils"

interface RowProps {
	padding?: string | number
	gap?: number
}

export const Row = styled.View<RowProps>`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: ${ makePadding };
`

export const WrappedRow = styled(Row)`
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: ${ ({ gap }) => gap || "16px" };
`


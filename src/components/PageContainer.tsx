import styled from 'styled-components/native';
import { ReactNode } from "react"
import { ScrollView } from "react-native"

interface PageContainerProps {
	children: ReactNode;
}

export const PageContainer = styled.View<{ theme: any }>`
  justify-content: center;
  align-items: center;
  padding: 20px;
`

export const ScrollablePageContainer = ({ children }: PageContainerProps) => {
	return <StyledScrollView>
		<PageContainer>{ children }</PageContainer>
	</StyledScrollView>
}

const StyledScrollView = styled(ScrollView)`
  padding: 0 16px;
`

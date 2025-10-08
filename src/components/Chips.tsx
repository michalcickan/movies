import { Chip } from "react-native-paper"
import React from "react"
import { WrappedRow } from "src/components/Row"

export interface ChipsProps {
	labels: string[]
}

export const Chips = ({ labels }: ChipsProps) =>
	<WrappedRow>
		{ labels.map((g) => (
			<Chip key={ g }>{ g }</Chip>
		)) }
	</WrappedRow>


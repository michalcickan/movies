import { BodyText, Label } from "src/components/Typography"
import React from "react"
import { View } from "react-native"

export interface InfoItemProps {
	label: string
	text: string
}

export const InfoItem = ({ label, text }: InfoItemProps) => <View>
	<Label flex={ 1 }>{ label }</Label>
	<BodyText flex={ 1 }>{ text }</BodyText>
</View>

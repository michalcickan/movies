import React from "react";
import { MD3Theme, Text } from "react-native-paper";
import styled, { css } from "styled-components/native";

// Common base props for all text components
interface BaseTextProps {
	color?: string;
	flex?: number;
	marginTop?: string | number;
	theme?: MD3Theme;
}

const textColor = ({ color, theme }: BaseTextProps) =>
	color || theme?.colors?.onSurface || "#000";

const optionalLayout = css<BaseTextProps>`
  ${ ({ flex }) => flex !== undefined && `flex: ${ flex };` }
  ${ ({ marginTop }) => marginTop !== undefined && `margin-top: ${ marginTop }px;` }
`;

export const Heading = styled(Text)<BaseTextProps>`
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
  color: ${ textColor };
  ${ optionalLayout }
`;

export const Subheading = styled(Text)<BaseTextProps>`
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
  color: ${ textColor };
  ${ optionalLayout }
`;

export const BodyText = styled(Text)<BaseTextProps>`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: ${ textColor };
  ${ optionalLayout }
`;

export const Label = styled(Text)<{ flex?: number }>`
  font-weight: 700;
  margin-right: 4px;
  ${ ({ flex }) => flex !== undefined && `flex: ${ flex };` }
`;

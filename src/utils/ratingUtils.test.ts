import { RatingProps } from "src/components/Rating";
import { parseRating } from "./ratingUtils"

describe("parseRating", () => {
	it("returns undefined if rating is undefined", () => {
		expect(parseRating(undefined)).toBeUndefined();
	});
	
	it("returns undefined if rating is 'N/A'", () => {
		expect(parseRating("N/A")).toBeUndefined();
	});
	
	it("parses valid rating string correctly", () => {
		const result: RatingProps | undefined = parseRating("4.5/10");
		expect(result).toEqual({
			rating: 4.5,
			totalNumber: 10
		});
	});
	
	it("falls back to 0 if rating part is invalid", () => {
		const result = parseRating("abc/10");
		expect(result).toEqual({
			rating: 0,
			totalNumber: 10
		});
	});
	
	it("falls back to 10 if totalNumber part is invalid", () => {
		const result = parseRating("4.5/xyz");
		expect(result).toEqual({
			rating: 4.5,
			totalNumber: 10
		});
	});
	
	it("handles missing totalNumber", () => {
		const result = parseRating("4.5/");
		expect(result).toEqual({
			rating: 4.5,
			totalNumber: 10
		});
	});
	
	it("handles empty string gracefully", () => {
		expect(parseRating("")).toBeUndefined();
	});
	
	it("handles single number string", () => {
		const result = parseRating("3");
		expect(result).toEqual({
			rating: 3,
			totalNumber: 10
		});
	});
});

import { makeFlex, makeMargin, makePadding } from "src/utils/styleUtils"

describe("style utilities", () => {
	describe("makePadding", () => {
		it("returns padding in px if number", () => {
			expect(makePadding({ padding: 10 })).toBe("10px");
		});
		
		it("returns padding as is if string", () => {
			expect(makePadding({ padding: "2rem" })).toBe("2rem");
		});
		
		it("returns default '16px' if undefined", () => {
			expect(makePadding({})).toBe("16px");
		});
	});
	
	describe("makeMargin", () => {
		it("returns margin with px if number", () => {
			expect(makeMargin({ margin: 8 })).toBe("margin: 8px");
		});
		
		it("returns margin as is if string", () => {
			expect(makeMargin({ margin: "1em" })).toBe("margin: 1em");
		});
		
		it("returns undefined if margin is undefined", () => {
			expect(makeMargin({})).toBeUndefined();
		});
	});
	
	describe("makeFlex", () => {
		it("returns flex with px if number", () => {
			expect(makeFlex({ flex: 1 })).toBe("flex: 1");
		});
		
		it("returns undefined if flex is string", () => {
			expect(makeFlex({ flex: "auto" })).toBeUndefined();
		});
		
		it("returns undefined if flex is undefined", () => {
			expect(makeFlex({})).toBeUndefined();
		});
	});
});

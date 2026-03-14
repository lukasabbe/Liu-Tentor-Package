import { describe, it } from "vitest";
import { getCourses } from "./index"
import { expect } from "vitest";

describe("Test", () => {
    it("Should be a long list", async () => {
        const result = await getCourses();
        expect(result?.length).toBeGreaterThan(100);
    });
});
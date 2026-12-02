import "jasmine";
import { execSync } from "child_process";
import * as path from "path";

describe("example script", () => {
    it("runs the comparator example end to end without errors", () => {
        const out = execSync("npx ts-node src/example.ts", {
            cwd: path.join(__dirname, ".."),
            encoding: "utf8",
            timeout: 120000
        });
        expect(out.length).toBeGreaterThan(0);
        expect(out).toContain("Comparator");
    });
});

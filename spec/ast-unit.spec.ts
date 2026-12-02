import "jasmine";
import { AstNode, Id, Arr, Int } from "../src/ast";

describe("AST node construction", () => {
    it("builds an identifier node", () => {
        const node = new Id("alpha");
        expect(node instanceof AstNode).toBe(true);
        expect(node.id).toBe("alpha");
    });

    it("builds an array node with size and values", () => {
        const size = [new Int(2)];
        const vals = [new Int(1), new Int(2)];
        const node = new Arr(vals, size);
        expect(node instanceof AstNode).toBe(true);
        expect(node.vals).toBe(vals);
        expect(node.size).toBe(size);
    });
});

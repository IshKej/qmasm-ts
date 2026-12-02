import "jasmine";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
const main = require("../src/main");
import { Weight, Coupling, Chain } from "../src/ast";

describe("main entry points", () => {
    it("parseString parses a weight statement", () => {
        const ast = main.parseString("abc 0.5\n");
        expect(ast.length).toBe(1);
        expect(ast[0] instanceof Weight).toBe(true);
        expect(ast[0].val).toBe(0.5);
        expect(ast[0].qubit.name).toBe("abc");
    });

    it("parseString parses a coupling statement", () => {
        const ast = main.parseString("abc def 0.5\n");
        expect(ast.length).toBe(1);
        expect(ast[0] instanceof Coupling).toBe(true);
        expect(ast[0].firstQubit.name).toBe("abc");
        expect(ast[0].secondQubit.name).toBe("def");
        expect(ast[0].val).toBe(0.5);
    });

    it("parseString parses a chain statement", () => {
        const ast = main.parseString("abc = ghi\n");
        expect(ast.length).toBe(1);
        expect(ast[0] instanceof Chain).toBe(true);
        expect(ast[0].firstQubit.name).toBe("abc");
        expect(ast[0].secondQubit.name).toBe("ghi");
    });

    it("parse reads a QMASM file from disk", () => {
        const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "qmasm-")), "prog.qmasm");
        fs.writeFileSync(file, "abc 0.5\n");
        try {
            const ast = main.parse(file);
            expect(ast.length).toBe(1);
            expect(ast[0] instanceof Weight).toBe(true);
        } finally {
            fs.unlinkSync(file);
        }
    });
});

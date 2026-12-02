import { describe, it, expect } from "vitest";
import { normalize, transpose, interval, noteName, parseNote } from "./notes";

// "normalize" function tests
describe("normalize", () => {
    it("leaves values already in 0–11 unchanged", () => {
        expect(normalize(0)).toBe(0);
        expect(normalize(11)).toBe(11);
    });

    it("wraps values above 11 back into range", () => {
        expect(normalize(12)).toBe(0);
        expect(normalize(19)).toBe(7);
    });

    it("wraps negative values into range", () => {
        expect(normalize(-1)).toBe(11);
        expect(normalize(-3)).toBe(9);
    });

    it("returns 0 (not -0) for negative multiples of 12", () => {
        expect(normalize(-12)).toBe(0);
    });

    it("wraps values more than one octave below 0", () => {
        expect(normalize(-25)).toBe(11);
    });
});

// "transpose" function tests
describe("transpose", () => {
    it("moves a note up by positive semitones", () => {
        expect(transpose(0, 7)).toBe(7);
    });

    it("wraps from B back to C", () => {
        expect(transpose(11, 1)).toBe(0);
    });

    it("moves a note down by negative semitones", () => {
        expect(transpose(0, -3)).toBe(9);
    });

    it("returns the same note for 0 semitones", () => {
        expect(transpose(5, 0)).toBe(5);
    });

    it("returns the same note after whole octaves", () => {
        expect(transpose(4, 24)).toBe(4);
    });
});

// "interval" function tests
describe("interval", () => {
    it("counts semitones up from one note to another", () => {
        expect(interval(0, 7)).toBe(7);
    });

    it("wraps past B when the second note is lower", () => {
        expect(interval(9, 0)).toBe(3);
    });

    it("returns 0 for the same note", () => {
        expect(interval(4, 4)).toBe(0);
    });

    it("gives different results when the arguments are swapped", () => {
        expect(interval(0, 9)).toBe(9);
        expect(interval(9, 0)).toBe(3);
    });
});

// "noteName" function tests
describe("noteName", () => {
    it("spells natural notes the same in both spellings", () => {
        expect(noteName(0, "sharp")).toBe("C");
        expect(noteName(0, "flat")).toBe("C");
    });

    it("uses sharps when spelling is sharp", () => {
        expect(noteName(1, "sharp")).toBe("C#");
        expect(noteName(10, "sharp")).toBe("A#");
    });

    it("uses flats when spelling is flat", () => {
        expect(noteName(1, "flat")).toBe("Db");
        expect(noteName(10, "flat")).toBe("Bb");
    });

    it("names the last pitch class correctly", () => {
        expect(noteName(11, "sharp")).toBe("B");
        expect(noteName(11, "flat")).toBe("B");
    });
});

// "parseNote" function tests
describe("parseNote", () => {
    it("parses natural notes", () => {
        expect(parseNote("C")).toBe(0);
        expect(parseNote("B")).toBe(11);
    });

    it("parses sharp names", () => {
        expect(parseNote("C#")).toBe(1);
        expect(parseNote("A#")).toBe(10);
    });

    it("parses flat names", () => {
        expect(parseNote("Db")).toBe(1);
        expect(parseNote("Bb")).toBe(10);
    });

    it("gives the same number for enharmonic names", () => {
        expect(parseNote("F#")).toBe(6);
        expect(parseNote("Gb")).toBe(6);
    });

    it("returns undefined for invalid names", () => {
        expect(parseNote("H")).toBeUndefined();
        expect(parseNote("")).toBeUndefined();
        expect(parseNote("c")).toBeUndefined();
    });

    it("round trips with noteName", () => {
        for (let pc = 0; pc < 12; pc++) {
            expect(parseNote(noteName(pc, "sharp"))).toBe(pc);
            expect(parseNote(noteName(pc, "flat"))).toBe(pc);
        }
    });
});
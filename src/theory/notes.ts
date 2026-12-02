export type PitchClass = number;

export type Spelling = "sharp" | "flat";

const SHARP_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", 
    "G", "G#", "A", "A#", "B"] as const;
const FLAT_NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", 
    "G", "Ab", "A", "Bb", "B"] as const;

// Takes any integer and returns the matching pitch class 
// from 0 to 11
export function normalize(n: number): PitchClass {
    return ((n % 12) + 12) % 12;
}

// Shifts a note up or down by some number of semitones
export function transpose(pc: PitchClass, semitones: number): PitchClass {
    return normalize(pc + semitones);
}

// Semitones going up from one note to another (0-11)
export function interval(from: PitchClass, to: PitchClass): number {
    return normalize(to - from);
}

// Returns the display name for a pitch class, using sharp or flat spelling
export function noteName(pc: PitchClass, spelling: Spelling): string {
    if (spelling === "sharp") {
        return SHARP_NAMES[pc];
    }
    else {
        return FLAT_NAMES[pc];
    }
}

// Converts a note name like "Bb" or "A#" to its pitch class, 
// or undefined if it isn't a valid name
export function parseNote(name: string): PitchClass | undefined {
    const sharpIndex = SHARP_NAMES.findIndex((n) => n === name);
    if (sharpIndex !== -1) {
        return sharpIndex;
    }

    const flatIndex = FLAT_NAMES.findIndex((n) => n === name);
    if (flatIndex !== -1) {
        return flatIndex;
    }

    return undefined;
}
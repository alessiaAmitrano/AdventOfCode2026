// The point of the puzzle is to find a the smallest string of letters that, repeated, allows to generate the input code
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

//PART 1

export function readInput(scriptUrl, filename = "input.txt") {
	const dir = path.dirname(fileURLToPath(scriptUrl));
	return fs
		.readFileSync(path.join(dir, filename), "utf8")
		.replace(/\r\n/g, "\n");
}

const inputCodes = readInput(import.meta.url).split("\n");

// so, if I have a few letters, I need to find all the possible combinations of those letters
// Then for each combination, I have to repeat the combination enough times
// that the output contains the letters in the original input in the right place

function* codeGenerator(chars, length, current = "") {
	if (current.length === length) {
		yield current;
		return;
	}
	for (const char of chars) {
		yield* codeGenerator(chars, length, current + char);
	}
}
let matches = [];

const createRegExp = (inputCode, lettersInInput) => {
	const pattern = inputCode
		.split("")
		.map((char) => {
			if (char === "?") return `[${lettersInInput.join("")}]`;
			return char;
		})
		.join("");
	return new RegExp(pattern, "i");
};

const findCommands = (inputCode, lettersInInput) => {
	let step = 0;
	const regex = createRegExp(inputCode, lettersInInput);
	while (step <= inputCode.length) {
		for (const code of codeGenerator(lettersInInput, step)) {
			// console.log(`Generated code: ${code}`);
			if (code.length === 0) continue;

			const repeatedCode = code.repeat(
				Math.ceil(inputCode.length / code.length),
			);

			if (regex.test(repeatedCode)) {
				// console.log(`Matching code: ${code}`);
				matches.push(code);
				break; // stop after finding the first match for this step
			}
		}
		step++;
	}
};

const findMatchesForAllInputCodes = (inputCodes) => {
	let count = 0;
	for (const inputCode of inputCodes) {
		const lettersInInput = [...new Set(inputCode.replace(/\?/g, ""))];
		matches = [];
		if (inputCode === "") continue;
		findCommands(inputCode, lettersInInput);
		if (matches.length === 0) {
			// this is the case for input codes like '???' where no letters are specified
			matches.push("a"); // we can arbitrarily choose 'a' as the smallest string of letters
		}
		// console.log(`Input code: ${inputCode}, commands: ${matches[0].length}`);
		count += matches[0].length;
	}
	return count;
};

// console.log(findMatchesForAllInputCodes(inputCodes));

//PART 2

// This takes too much time because it generates all possible combinations of letters for the entire concatenated input, which can be extremely large.
// console.log(
// 	findMatchesForAllInputCodes([inputCodes.toString().replace(/,/g, "")]),
// );

const shortestCommandLength = (inputCode) => {
	const code = inputCode.toLowerCase();

	for (let length = 1; length <= code.length; length++) {
		const letters = new Array(length);
		let valid = true;

		for (let i = 0; i < code.length; i++) {
			if (code[i] === "?") continue;

			const position = i % length;
			if (letters[position] !== undefined && letters[position] !== code[i]) {
				valid = false;
				break;
			}
			letters[position] = code[i];
		}

		if (valid) return length;
	}

	return 0; // Empty input
};

const matchesForAllInputCodes = (inputCodes) =>
	inputCodes.reduce((sum, code) => sum + shortestCommandLength(code), 0);

console.log(
	"matches",
	matchesForAllInputCodes([inputCodes.toString().replace(/,/g, "")]),
);

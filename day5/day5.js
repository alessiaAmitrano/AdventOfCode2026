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

const inputCodes = readInput(import.meta.url)
	.split("\n")[0]
	.split(/\s/);

console.log(inputCodes);

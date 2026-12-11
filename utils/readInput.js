import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export function readInput(scriptUrl, filename = "input.txt") {
	const dir = path.dirname(fileURLToPath(scriptUrl));
	return fs
		.readFileSync(path.join(dir, filename), "utf8")
		.replace(/\r\n/g, "\n");
}

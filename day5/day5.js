// PART 1
import { readInput } from "../utils/readInput.js";

const inputCodes = readInput(import.meta.url)
	.split("\n")[0]
	.split(/\s/);
const maxSteps = 3;
const possibleCodes = [];
let allFinalNumbers = [];

// The elves want to know every number they can generate with at most three button presses
// BUTTONS:
// [bksp] removes the last character from the current input, if input is 0, it stays 0,
//        if input is another single digit number, it becomes 0
//        if input is a multi-digit number, it removes the last digit
// [oct]  converts the current input to octal representation, so the decimal number needs to be converted to binary first
// [n]    Appends the digit n to the current input, so if the current input is 0 and n is 5, the input becomes 5
//        if the current input is another number, it appends n to the end of the number
// [*n]  Multiplies the current input by n, so if the current input is 5 and n is 3, the input becomes 15
//        if the current input is 0, it stays 0
// [/n]  Divides the current input by n, so if the current input is 15 and n is 3, the input becomes 5
//        if the current input is 0, it stays 0
// [n=>m] Replaces the digit n with the digit m in the current input, so if the current input is 123 and the button is 2=>5, the input becomes 153
//        if the current input does not contain n, it stays the same

// So we need to consider all possible sequences of up to three button presses and track the resulting numbers.
function* codeGenerator(chars, length, current = []) {
	if (current.length === length) {
		yield current;
		return;
	}
	for (const char of chars) {
		yield* codeGenerator(chars, length, [...current, char]);
	}
}

for (let step = 1; step <= maxSteps; step++) {
	for (const code of codeGenerator(inputCodes, step)) {
		possibleCodes.push(code);
	}
}

const calculateFinalNumber = (buttonsPressed) => {
	// we start from 0
	let count = 0;
	console.log("buttonsPressed", buttonsPressed);
	buttonsPressed.forEach((button) => {
		console.log("Processing button:", button);
		switch (true) {
			case !!/\[[0-9]\]/.test(button):
				console.log("Appending digit", button, "to", count);
				count = parseInt(count.toString() + button.replace(/\[|\]/g, ""), 10);
				break;
			case !!/\[\*([0-9]+)\]/.test(button):
				const multiplier = parseInt(button.replace(/\[|\]|\*/g, ""), 10);
				console.log("Multiplying", count, "by", multiplier);
				count *= multiplier;
				break;
			case !!/\[\/([0-9]+)\]/.test(button):
				const divisor = parseInt(button.replace(/\[|\]|\//g, ""), 10);
				console.log("Dividing", count, "by", divisor);
				count = Math.floor(count / divisor);
				break;
			case !!/\[([0-9])->([0-9])\]/.test(button):
				const [_, from, to] = button.match(/\[([0-9])->([0-9])\]/);
				console.log("Replacing", from, "with", to, "in", count);
				count = parseInt(
					count.toString().replace(new RegExp(from, "g"), to),
					10,
				);
				break;
			case button === "[bksp]":
				if (count.toString().length === 1) {
					count = 0;
				} else {
					console.log("Removing last digit from", count);
					count = Math.floor(count / 10);
				}
				break;
			case button === "[oct]":
				console.log("Converting", count, "to octal");
				count = parseInt(count.toString(8));
				break;
		}
	});
	console.log("Final count:", count);
	return count;
};

for (const code of possibleCodes) {
	allFinalNumbers.push(calculateFinalNumber(code));
}
allFinalNumbers = [...new Set(allFinalNumbers)];
console.log("All final numbers:", allFinalNumbers);

const sum = allFinalNumbers.reduce((acc, num) => acc + num, 0);
console.log("Sum of all final numbers:", sum);

// Part 2

// If we need to calculate the sum of all the numbers that can be obtained from all possible button sequences of infinite length
// but the numbers obtained can only have 4 digits, we need to consider only sequences that result in 4-digit numbers.

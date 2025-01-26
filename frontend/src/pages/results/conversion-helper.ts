	// binary to decimal
	export function convertBinaryToDecimalExplanation(binary: string, decimal: string): string {
		let explanation = '';
		const binaryDigits = binary.split('').reverse();
		explanation += `Converting binary ${binary} to decimal:<br>`;

		let steps = [];
		for (let i = 0; i < binaryDigits.length; i++) {
			if (binaryDigits[i] === '1') {
				steps.push(`2^${i} = ${Math.pow(2, i)}`);
			}
		}

		explanation += `The positions with 1 in the binary number are:<br>`;
		explanation += steps.join('<br>') + '<br>';

		explanation += `Now, add up those values:<br>`;
		explanation +=
			steps.map((step) => step.split('=')[1].trim()).join(' + ') +
			` = ${decimal}`;
		return explanation;
	}

	// decimal to binary  other way around
	export function convertDecimalToBinaryExplanation(decimal: string, binary: string): string {
		let explanation = '';
		let num = parseInt(decimal, 10);
		let steps = [];

		explanation += `Converting decimal ${decimal} to binary:<br>`;
		explanation += `Keep dividing the number by 2 and record the remainders:<br>`;

		while (num > 0) {
			const remainder = num % 2;
			steps.push(
				`${num} ÷ 2 = ${Math.floor(num / 2)} (remainder: ${remainder})`
			);
			num = Math.floor(num / 2);
		}

		explanation += steps.join('<br>') + '<br>';
		explanation += `Now, write the remainders in reverse order: ${binary}`;
		return explanation;
	}

	// binary to hex
	export function convertBinaryToHexExplanation(binary: string, hex: string): string {
		let explanation = '';
		explanation += `Converting binary ${binary} to hexadecimal:<br>`;

		explanation += `Group the binary digits into groups of 4 (starting from the right):<br>`;
		const paddedBinary = binary.padStart(
			Math.ceil(binary.length / 4) * 4,
			'0'
		);
		const groups = paddedBinary.match(/.{1,4}/g) || [];

		explanation += groups.join(' ') + '<br>';
		explanation += `Convert each group to its hexadecimal equivalent:<br>`;

		const hexValues = groups.map(
			(group) =>
				`${group} = ${parseInt(group, 2).toString(16).toUpperCase()}`
		);
		explanation += hexValues.join('<br>') + '<br>';

		explanation += `Combine the hexadecimal values to get the result: ${hex}`;
		return explanation;
	}

	// hex to binary
	export function convertHexToBinaryExplanation(hex: string, binary: string): string {
		let explanation = '';
		explanation += `Converting hexadecimal ${hex} to binary:<br>`;

		explanation += `Convert each hexadecimal digit to its 4-bit binary equivalent:<br>`;
		const binaryValues = hex
			.split('')
			.map(
				(char) =>
					`${char} = ${parseInt(char, 16)
						.toString(2)
						.padStart(4, '0')}`
			);
		explanation += binaryValues.join('<br>') + '<br>';

		explanation += `Combine the binary values to get the result: ${binary}`;
		return explanation;
	}

	// decimal to hex
	export function convertDecimalToHexExplanation(decimal: string, hex: string): string {
		let explanation = '';
		let decValue = parseInt(decimal, 10);
		explanation += `Converting decimal ${decimal} to hexadecimal:<br>`;

		let steps = [];
		while (decValue > 0) {
			const remainder = decValue % 16;
			steps.push(
				`${decValue} ÷ 16 = ${Math.floor(
					decValue / 16
				)} remainder ${remainder} (${remainder
					.toString(16)
					.toUpperCase()})`
			);
			decValue = Math.floor(decValue / 16);
		}

		explanation += `Divide the decimal number by 16 repeatedly and note the remainders:<br>`;
		explanation += steps.reverse().join('<br>') + '<br>';

		explanation += `Write the remainders from bottom to top to get the result: ${hex}`;
		return explanation;
	}

	// hex to decimal
	export function convertHexToDecimalExplanation(hex: string, decimal: string): string {
		let explanation = '';
		explanation += `Converting hexadecimal ${hex} to decimal:<br>`;

		const hexDigits = hex.split('').reverse();
		explanation += `Break the hexadecimal number into its digits and calculate their decimal values:<br>`;

		let steps = hexDigits.map(
			(digit, i) =>
				`${digit} × 16^${i} = ${parseInt(digit, 16) * Math.pow(16, i)}`
		);
		explanation += steps.join('<br>') + '<br>';

		explanation += `Add up these values to get the result: ${decimal}`;
		return explanation;
	}

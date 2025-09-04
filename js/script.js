'use strict';

/* Minimum Task 1 */
let numb1 = 0.1;
let numb2 = 0.2;
let sum1 = numb1 + numb2;
console.log(+sum1.toPrecision(2));

/* Minimum Task 2 */
let string1 = "1";
let numb3 = 2;
let sum2 =+ string1 + numb3;
console.log(sum2);

/* Minimum Task 3 */

function isSSDSizeCorrect (size) {
	while (!Number.isFinite(size) || size <= 0 || isNaN(size)) {
				size = +prompt("Your SSD size value is incorrect! It should be a positive number above zero! What is your real SSD size in GB?", 256);
	}
	return size;
};

function isFileSizeCorrect (size) {
	while (!Number.isFinite(size) || size <= 0) {
				size = +prompt("Your file size value is incorrect! It should be a positive number above zero! What is your correct file size in MB?", 256);
	}
	return size;
};

function calculateFilesQuantity(ssd, file) {
	filesQuantity = parseFloat((ssd / file).toFixed(3));
	//console.log(filesQuantity);
	filesQuantityInt = Math.floor(filesQuantity);
	//console.log(filesQuantityInt);
	freeSpaceLeft = ssd - filesQuantityInt * file;
	//console.log(freeSpaceLeft);
	if (!freeSpaceLeft) {
		freeSpaceLeft = freeSpaceLeft 
	}

};

let ssdSize = +prompt("What is your SSD size in GB?", 256);
//console.log(ssdSize);

const SSD_SIZE = isSSDSizeCorrect(ssdSize) * 1000;
//console.log(SSD_SIZE);

let fileSize = 820;
let filesQuantity;
let filesQuantityInt;
let freeSpaceLeft;
let isInitialFileSize = confirm(`Does your file size ${fileSize}MB?`);
//console.log(isInitialFileSize);
//console.log(typeof isInitialFileSize);


if (isInitialFileSize) {
	calculateFilesQuantity(SSD_SIZE, fileSize);
}
else {
	fileSize = isFileSizeCorrect(+prompt("What is your file size in MB?", 820));
	console.log(fileSize);
	calculateFilesQuantity(SSD_SIZE, fileSize);
};

alert(`Your SSD can hold ${filesQuantityInt} files. And it still has ${freeSpaceLeft}MB of free space!`);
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
	while (!Number.isFinite(size) || size <= 0 || isNaN(size)) {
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

/* Normal Task 1 */

function isCashCorrect(cash) {
	while (!Number.isFinite(cash) || cash < 0 || isNaN(cash)) {
				cash = +prompt("Your wallet cash value is incorrect! It should be a positive number... or zero sometimes! What do your really have in your wallet in hryvnias? I don't asking you about the $.", walletCashQuantity);
	}
	return cash;
};

function isPriceCorrect(price) {
	while (!Number.isFinite(price) || price <= 0 || isNaN(price)) {
				size = +prompt(`The price value you entered for ${productName} is incorrect! It should be a positive number above zero! What is the correct price in hryvnias?`, purchasePrice);
	}
	return price;
};

function calculatePurchaseQuantity(cash, price) {
	purchaseQuantity = parseFloat((cash / price).toFixed(2));
	console.log(purchaseQuantity);
	purchaseQuantityInt = Math.floor(purchaseQuantity);
	console.log(purchaseQuantityInt);
	freeWalletCash = cash - purchaseQuantityInt * price;
	console.log(freeWalletCash);
	if (!freeWalletCash) {
		freeWalletCash = freeWalletCash;
	}

};

let walletCashQuantity = 20000;
let purchasePrice = 15000;
let productName = "JW Blue Label";
let purchaseQuantity;
let purchaseQuantityInt;
let freeWalletCash;

walletCashQuantity = +prompt(`How much money is still left in your wallet, Ivan? In hryvnias, not in dollars!`, walletCashQuantity);
console.log(walletCashQuantity);

const WALLET_CASH = isCashCorrect(walletCashQuantity);
console.log(WALLET_CASH);

purchasePrice = isPriceCorrect(+prompt(`Is this correct cost of the ${productName}, Ivan? 15,000 hryven?`, purchasePrice));
console.log(purchasePrice);


calculatePurchaseQuantity(WALLET_CASH, purchasePrice);
console.log(purchaseQuantity);

if (freeWalletCash > 0 && purchaseQuantityInt > 0) {
	alert(`Your can purchase ${purchaseQuantityInt} bottles! And you still have ${freeWalletCash} UAH pocket cash in your wallet!`);
}
else if (freeWalletCash == 0 && purchaseQuantityInt > 0) {
	alert(`Your can purchase ${purchaseQuantityInt} bottles! But you don't have any pocket cash in your wallet any more :( `);
}
else if (freeWalletCash >= 25 && purchaseQuantityInt <= 0 ) {
	alert(`Your don't have enough money to purchase ${productName}! But you still have ${freeWalletCash} UAH in your wallet to buy some beer :) `);
}
else if (freeWalletCash >= 1 && purchaseQuantityInt == 0) {
	alert(`Your don't have enough money to purchase ${productName}! You still have ${freeWalletCash} UAH in your wallet... It may be enough to buy something.. maybe. `);
}
else {
	alert(`Your don't have enough money to purchase ${productName}! You even don't have anything left in your wallet... `);
};

/* Normal Task 2 */
function isNumberCorrect(numb) {
	while (!Number.isFinite(numb) || 1000 < numb || numb <= 0 || isNaN(numb)) {
				numb = +prompt(`Number you entered is incorrect! It should be a three digit number above zero! Please enter a  correct number?`, userNumber);
	}
	return numb;
};

function reverseNumber(numb) {
  let reversed = 0;
  while (numb > 0) {
    reversed = reversed * 10 + (numb % 10);
	console.log(`reversed: ${reversed}`);
	
    numb = Math.floor(numb / 10);
		console.log(`numb: ${numb}`);
  }
  return reversed;
};

function reverseRec(num, reversed = 0) {
  if (num === 0) return reversed;
  return reverseRec(Math.floor(num / 10), reversed * 10 + (num % 10));
};

let userNumber = 123;
userNumber = isNumberCorrect(+prompt("Please enter any three digit number", userNumber));

let palindrom = String(userNumber).split("").reverse().join("");
alert(`Your reversed number using string split is: ${palindrom}`);

let palindrom2 = reverseNumber(userNumber);
alert(`Your reversed number using number reverse is: ${palindrom2}`);


let palindrom3 = reverseRec(userNumber);
alert(`Your reversed number using recurse reverse is: ${palindrom3}`);
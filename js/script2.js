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







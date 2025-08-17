





//Reverse a String
function reverseString(string){
  return string.split('').reverse().join('')

}

// console.log(reverseString("world"));







//count vowels in a string
function countVowels(string){

  let count = 0

  str = string.toLowerCase()

  for (let i =0; i <str.length; i++){
    if('aeiou'.includes(str[i])){
      count ++
    }

  }

  return count

}

// console.log(countVowels("Hello World"));




//Check for Palindrome
function isPalindrome(string){
  const lowerCaseString = string.toLowerCase();

  const reversedString = lowerCaseString.split('').reverse().join('');

  return lowerCaseString === reversedString
}


// console.log(isPalindrome("Racecar"));





//Find the Maximum Number
function findMaxNumber(arr){

  if(arr.length === 0){
    return undefined
  }


  return Math.max(...arr)





}

// console.log(findMaxNumber([1, 2, 3, 4, 5,6]));



//Remove Duplicates from an Array
function removeDuplicates(arr){
  return [...new Set(arr)];
}


// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));







//Sum of All Numbers in an Array
function sumArray(arr) {

  let sum = 0;

  for (let i = 0; i < arr.length; i++) {

    sum += arr[i];

  }
  return sum;
}

// console.log(sumArray([1, 2, 3, 4]));  





//Find Even Numbers in an Array
function findEvenNumbers(arr) {

  let evenNumbers = [];

  for (let i = 0; i < arr.length; i++) {

    if (arr[i] % 2 === 0) {

      evenNumbers.push(arr[i]);

    }

  }

  return evenNumbers;


}

// console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));  





// Capitalize First Letter of Each Word
function capitalizeWords(str) {

  return str.split(' ').map(word => {

    if (word.length === 0) return ''; 

    return word[0].toUpperCase() + word.slice(1);
  }).join(' '); 
  
}

console.log(capitalizeWords("hello world this is a test"));



//Find the Factorial of a Number
function findFactorial(num) {

  if (num < 0) {

    return "Factorial is not defined for negative numbers";

  }



  let result = 1;

  while (num > 1) {

    result *= num;

    num--;

  }

  return result;

}

// console.log(findFactorial(5));  
// console.log(findFactorial(0));  
// console.log(findFactorial(1));  




// PingPong Challenge
function pingPong() {

  for (let i = 1; i <= 20; i++) {

    let output = '';
    
    if (i % 3 === 0) output += "Ping";
    if (i % 5 === 0) output += "Pong";
    
    console.log(output || i); 
  }
}

// pingPong();


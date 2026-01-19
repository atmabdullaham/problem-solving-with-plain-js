// Problem 1: Reverse a String
const stringReverser = (s)=>{
    let reversedString = "";
    for(let i = s.length; i>0; i--){
       reversedString += s[i-1]
    }
    return reversedString
}

const reversed = stringReverser("Abdullah")
// console.log(reversed)


// Problem 2: Count Vowels in a String

const vowelsCounter = (w)=>{
    let vowelCount = 0;
    const l = w.toLowerCase()
    for(let i = 0; i<w.length; i++){
        if(l[i] === "a" | "e" | "i" |"o" | "u"){
            vowelCount += 1;
        }
    }
    return vowelCount
}

const totalVowels = vowelsCounter("Abdullah")
// console.log(totalVowels)


// Problem 3: Check for Palindrome

const palindromeChecker = (s)=>{
    let reversedString = "";
    let isPalindrome = false;
    const l = s.toLowerCase().replace(/[^a-z0-9]/g, " ");
    for(let i = s.length; i>0; i--){
       reversedString += l[i-1]
    }
    if(reversedString === l){
        isPalindrome = true;
    }
    return isPalindrome
}

const isPalindrome = palindromeChecker("Madam madam")
// console.log(isPalindrome)

// Problem 4: Find the Maximum Number

const largetNumerFinder = (a)=>{
    let largest = 0;
    for(let i = 0; i<a.length; i++ ){
        if(a[i] > largest){
            largest = a[i]
        }

    }
    return largest
}

const largetNumber = largetNumerFinder([1, 12, 4, 9])
// console.log(largetNumber)


// Problem 5: Remove Duplicates from an Array

const duplicatesRemover = (a) => {
    const unique = [];

    unique.push(a[0]);

    for (let i = 1; i < a.length; i++) {
        let isDuplicate = false;

        for (let j = 0; j < unique.length; j++) {
            if (unique[j] === a[i]) {
                isDuplicate = true;
                break;
            }
        }

        if (!isDuplicate) {
            unique.push(a[i]);
        }
    }

    return unique;
};

const uniquearray1 = duplicatesRemover([1, 1, 2, 2, 4, 5]);
// console.log(uniquearray1);

//  Problem 6: Sum of All Numbers in an Array

const sumOfArrayNumber = a =>{
    let sum = 0;
    for(const i of a){
        sum += i
    }
    return sum
}
const test6 = sumOfArrayNumber([1, 2, 4])
// console.log(test6);



// Problem 7: Find Even Numbers in an Array
const evenNumberFinder = a => {
    let evenNumbers = [];

    for (const i of a) {
        if ((i % 2) === 0) {
            evenNumbers.push(i);
        }
    }

    return evenNumbers;
};

const test7 = evenNumberFinder([1, 2, 3, 50]);
// console.log(test7);



// Problem 8: Capitalize First Letter of Each Word
const firstLetterCapitalizer = w => {
    const words = w.split(" ");
    let result = "";

    for (let i = 0; i < words.length; i++) {
        const firstChar = words[i].charAt(0).toUpperCase();
        const rest = words[i].slice(1);
        result += firstChar + rest + " ";
    }

    return result.trim();
};

// console.log(firstLetterCapitalizer("abdullah al mamun"));



// Problem 9: Find the Factorial of a Number
const factorialFinder = n => {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result = result * i;
    }

    return result;
};

const test9 = factorialFinder(5);
// console.log(test9);


// Problem 10: PingPong Challenge
const pingPong = () => {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("PingPong");
        } else if (i % 3 === 0) {
            console.log("Ping");
        } else if (i % 5 === 0) {
            console.log("Pong");
        } else {
            console.log(i);
        }
    }
};

// pingPong(); 
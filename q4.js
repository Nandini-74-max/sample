let arr = [
    1, 2, 3, 4, 5,
    6, 7, 8, 9, 10,
    11, 12, 13, 14, 15,
    16, 17, 18, 19, 20
];

console.log("Original Array:");
console.log(arr);

// Adding element at beginning
arr.unshift(0);
console.log("After adding first element:");
console.log(arr);

// Adding element at end
arr.push(21);
console.log("After adding last element:");
console.log(arr);

// Removing first element
arr.shift();
console.log("After removing first element:");
console.log(arr);

// Removing last element
arr.pop();
console.log("After removing last element:");
console.log(arr);

// Work completed in feature4 branch
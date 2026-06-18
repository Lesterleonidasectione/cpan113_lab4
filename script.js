// Part 1: Declaring a Function


function greet(name = "friend") { 
    return "Hello " + name + "!";
}

// Step 2: Invoke greet()
console.log(greet("Lester"));
console.log(greet()); // Bonus: default value


// Part 2: Working with Parameters & Returning


function addNumbers(num1, num2) {
    return num1 + num2;
}

console.log("Sum:", addNumbers(5, 7));


// Part 3: Function Scope


let x = 10; // global variable

function changeValue() {
    let x = 99; // local variable
    console.log("Inside function, x =", x);
}

console.log("Before calling function, x =", x);
changeValue();
console.log("After calling function, x =", x);


// Part 4: Closures


function outerFunction() {
    let count = 0;

    return function() {
        count++;
        console.log("Current count:", count);
        return count;
    };
}

const counter = outerFunction();

counter(); // 1
counter(); // 2
counter(); // 3


// Bonus Challenge


function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log("Double 5 =", double(5));
console.log("Triple 5 =", triple(5));

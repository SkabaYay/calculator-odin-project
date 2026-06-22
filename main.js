const BODY = document.querySelector("body");
const CONTAINER = BODY.querySelector(".container");
const CONTAINER_UP = CONTAINER.querySelector(".up");

const NUM_LIST = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const OPERATOR_LIST = ["+", "-", "x", "/"];
const OTHER_LIST = ["AC", "="];
const AC_INDEX = 0
const EQUALS_INDEX = 1

let numberOne = "";
let operator = "";
let numberTwo = "";

let switchNumber = false
let clearNumber = true

function add(numOne, numTwo) {
    let result = Number(numOne) + Number(numTwo)
    return checkFloat(result)
}

function subtract(numOne, numTwo) {
    let result = Number(numOne) - Number(numTwo)
    return checkFloat(result)
}

function multiply(numOne, numTwo) {
    let result = Number(numOne) * Number(numTwo)
    return checkFloat(result)
}

function divide(numOne, numTwo) {
    if (numTwo === "0") {
        return "Error: Division by zero"
    } else {
        if (numOne % numTwo === 0) {
            return Number(numOne) / Number(numTwo)
        } else {
            return Math.round((Number(numOne) / Number(numTwo)) * 100) / 100
        }
    }
}

function checkFloat(result) {
    if (result % 1 === 0) {
        console.log("whole number")
        return result
    } else {
        console.log("float number")
        return Math.round(result * 100) / 100   
    }
}

function inputNumberIntoField(element) {
    if (clearNumber === true) {
        CONTAINER_UP.textContent = element.textContent
        clearNumber = false
    } else {
        CONTAINER_UP.textContent += element.textContent
    }
    checkSwitchNumber(element)
}

function checkSwitchNumber(element) {
    if (switchNumber === false) {
        numberOne += element.textContent
        console.log("number one switched")
    } else {
        numberTwo += element.textContent
        console.log("number two switched")
    }
    console.log("number one: " + numberOne);
    console.log("number two: " + numberTwo);
    console.log("operator: " + operator);
}

function inputOperator(element) {
    operator = element.textContent;
    switchNumber = true;
    clearNumber = true;
}

function clear() {
    numberOne = "";
    numberTwo = "";
    operator = "";
    switchNumber = false;
    clearNumber = true;
    CONTAINER_UP.textContent = "0"
}

function operate() {
    if (operator === "+") {
        CONTAINER_UP.textContent = String(add(numberOne, numberTwo))
    } else if (operator === "-") {
        CONTAINER_UP.textContent = String(subtract(numberOne, numberTwo))
    } else if (operator === "x") {
        CONTAINER_UP.textContent = String(multiply(numberOne, numberTwo))
    } else if (operator === "/") {
        CONTAINER_UP.textContent = String(divide(numberOne, numberTwo))
    }
    if (CONTAINER_UP.textContent === "Error: Division by zero") {
        numberOne = ""
        switchNumber = false
    } else {
        numberOne = CONTAINER_UP.textContent;
    }
    numberTwo = "";
    clearNumber = true;
}

function inputButton(element) {
    if (NUM_LIST.includes(element.textContent)) {
        inputNumberIntoField(element)
    } else if (OPERATOR_LIST.includes(element.textContent)) {
        inputOperator(element)
    } else if (element.textContent === OTHER_LIST[AC_INDEX]) {
        clear()
    } else {
        operate()
    }
}
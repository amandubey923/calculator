function clearScreen() {
    document.getElementById("result").value = "";
}

function deleteLast() {
    let result = document.getElementById("result").value;
    document.getElementById("result").value = result.slice(0, -1);
}

function appendNumber(number) {
    document.getElementById("result").value += number;
}

function appendOperator(operator) {
    let result = document.getElementById("result").value;
    if (result.length > 0 && "+-*/.".indexOf(result[result.length - 1]) === -1) {
        document.getElementById("result").value += operator;
    }
}

function appendFunction(func) {
    let result = document.getElementById("result").value;

    if (func === 'sqrt') {
        document.getElementById("result").value = Math.sqrt(eval(result));
    } else if (func === 'pow') {
        let parts = result.split("^");
        if (parts.length === 2) {
            document.getElementById("result").value = Math.pow(eval(parts[0]), eval(parts[1]));
        }
    } else if (func === 'sin') {
        document.getElementById("result").value = Math.sin(eval(result) * Math.PI / 180);
    } else if (func === 'cos') {
        document.getElementById("result").value = Math.cos(eval(result) * Math.PI / 180);
    } else if (func === 'tan') {
        document.getElementById("result").value = Math.tan(eval(result) * Math.PI / 180);
    } else if (func === 'log') {
        document.getElementById("result").value = Math.log10(eval(result));
    } else if (func === 'ln') {
        document.getElementById("result").value = Math.log(eval(result));
    } else if (func === 'exp') {
        document.getElementById("result").value = Math.exp(eval(result));
    } else if (func === 'pi') {
        document.getElementById("result").value += Math.PI;
    } else if (func === 'factorial') {
        document.getElementById("result").value = factorial(eval(result));
    }
}

function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

function calculate() {
    try {
        let result = eval(document.getElementById("result").value);
        document.getElementById("result").value = result;
    } catch (error) {
        document.getElementById("result").value = "Error";
    }
}

let first = "";
let second = "";
let operator = "";
let history = "";

const display = document.getElementById("display");

function addNumber(value){

    if(operator===""){

        if(value==="." && first.includes(".")) return;

        if(first.includes(".")){
            const part = first.split(".")[1];

            if(part.length>=1) return;

            if(Number(value)>8) return;
        }

        first += value;
updateDisplay();
    }else{

        if(value==="." && second.includes(".")) return;

        if(second.includes(".")){
            const part = second.split(".")[1];

            if(part.length>=1) return;

            if(Number(value)>8) return;
        }

        second += value;
        updateDisplay();
    }
}

function setOperator(op){

    if(first==="") return;

    // Если уже введено второе число, сначала считаем предыдущий пример.
    if (operator !== "" && second !== "") {
        calculate();
    }

    if (history === "") {
        history = first;
    }
    operator = op;

    updateDisplay();
}

function calculate(){

    if(first==="" || second==="") return;

    const result = addBoxes(Number(first),Number(second));

    history += " " + operator + " " + second;
    first = String(result);
    second = "";
    operator = "";
    updateDisplay();
}

function clearDisplay(){

    first="";
    second="";
    operator="";
    history="";
    updateDisplay();
}

function addBoxes(a,b){

    let whole = Math.floor(a)+Math.floor(b);

    let partA = Math.round((a%1)*10);
    let partB = Math.round((b%1)*10);

    let parts = partA + partB;

    whole += Math.floor(parts/8);

    parts = parts%8;

    if(parts===0){
        return whole;
    }

    return Number(whole + "." + parts);
}
function updateDisplay() {
    if (operator === "") {
        display.textContent = history === "" || history === first
            ? first
            : history + " = " + first;
    } else {
        display.textContent = history + " " + operator + " " + second;
    }
}

function deleteLast() {

    if (second !== "") {
        second = second.slice(0, -1);
    } else if (operator !== "") {
        operator = "";
    } else {
        first = first.slice(0, -1);
    }

    updateDisplay();
}

function sumar() {
    sonarBeep();
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = "Resultado: " + (a + b);
}

function restar() {
    sonarBeep();
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = "Resultado: " + (a - b);
}

function multiplicar() {
    sonarBeep();
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = "Resultado: " + (a * b);
}

function dividir() {
    sonarBeep();
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    if (b === 0) {
        document.getElementById("resultado").innerText = "No se puede dividir entre 0";
    } else {
        document.getElementById("resultado").innerText = "Resultado: " + (a / b);
    }
}

function sonarBeep() {
    let sonido = document.getElementById("beep");
    sonido.currentTime = 0;
    sonido.play();
}

function limpiar() {
    sonarBeep();
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultado").innerText = "Resultado:";
}




let numero1 = 10;
let numero2 = 5;
let operacion = "suma";

function realizarOperacion(num1, num2, operacion) {
    if (operacion === "suma") {
        return num1 + num2;
    } else if (operacion === "resta") {
        return num1 - num2;
    } else if (operacion === "multiplicacion") {
        return num1 * num2;
    } else if (operacion === "division") {
        if (num2 === 0) {
            return "Error: no se puede dividir entre 0";
        }
        return num1 / num2;
    } else {
        return "Operación no válida";
    }
}

if (
    operacion !== "suma" &&
    operacion !== "resta" &&
    operacion !== "multiplicacion" &&
    operacion !== "division"
) {
    console.log("La operación ingresada no es válida.");
} else {
    console.log("Resultado inicial:", realizarOperacion(numero1, numero2, operacion));
}

let continuar = true;

while (continuar) {
    let op = prompt("Ingrese una operación (suma, resta, multiplicacion, division) o 'salir':");

    if (op === "salir") {
        continuar = false;
        break;
    }

    let n1 = parseFloat(prompt("Primer número:"));
    let n2 = parseFloat(prompt("Segundo número:"));

    let resultado = realizarOperacion(n1, n2, op);

    alert("Resultado: " + resultado);
    console.log("Resultado:", resultado);
}

console.log("Gracias por usar la calculadora.");
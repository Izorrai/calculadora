'use strict';


const operacionesBinarias = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    'X': (a, b) => a * b,
    '/': (a, b) => b === 0 ? 'Error' : a / b,
    '^': (a, b) => a ** b
};

const etiquetas = [
    '%', '^', 'C', '/',
    '7', '8', '9', 'X',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '√', 'sin', 'cos', 'tan',
    '+/-', '0', ',', '='
];

let display, op1, operadorActual, esperarSegundoOperando = false;

document.addEventListener('DOMContentLoaded', () => {
    display = document.querySelector('#display');
    cargarBotonera();
});

function cargarBotonera() {
    const botonera = document.querySelector('#botonera');

    etiquetas.forEach(etiqueta => {
        const boton = document.createElement('button');
        boton.innerText = etiqueta;
       
        if (etiqueta === '=') {
            boton.className = 'igual';
            boton.onclick = ejecutarOperacion;
        } else if (['+', '-', 'X', '/', '^'].includes(etiqueta)) {
            boton.className = 'operacion';
            boton.onclick = () => prepararOperacionBinaria(etiqueta);
        } else if (Number.isInteger(+etiqueta) || etiqueta === '0') {
            boton.onclick = () => añadirNumero(etiqueta);
        } else {
            boton.className = 'operacion-avanzada';
            boton.onclick = () => manejarEspeciales(etiqueta);
        }

        botonera.appendChild(boton);
    });
}

function añadirNumero(num) {
    if (display.innerText === '0' || display.innerText === 'Error' || esperarSegundoOperando) {
        display.innerText = num;
        esperarSegundoOperando = false;
    } else {
        display.innerText += num;
    }
}

function manejarEspeciales(tecla) {
    const valorActual = normalizar(display.innerText);

    switch (tecla) {
        case 'C':
            display.innerText = '0';
            op1 = null;
            operadorActual = null;
            break;
        case ',':
            if (!display.innerText.includes(',')) display.innerText += ',';
            break;
        case '+/-':
            display.innerText = formatear(valorActual * -1);
            break;
        case '%':
            display.innerText = formatear(valorActual / 100);
            break;
        case '√':
            if (valorActual < 0) return mostrarError();
            actualizarDisplay(Math.sqrt(valorActual));
            break;
        case 'sin':
            actualizarDisplay(Math.sin(aRadianes(valorActual)));
            break;
        case 'cos':
            actualizarDisplay(Math.cos(aRadianes(valorActual)));
            break;
        case 'tan':
            actualizarDisplay(Math.tan(aRadianes(valorActual)));
            break;
    }
}

function prepararOperacionBinaria(op) {
    op1 = normalizar(display.innerText);
    operadorActual = op;
    esperarSegundoOperando = true;
}

function ejecutarOperacion() {
    if (!operadorActual || op1 === null) return;

    const op2 = normalizar(display.innerText);
    const resultado = operacionesBinarias[operadorActual](op1, op2);

    if (resultado === 'Error' || isNaN(resultado)) {
        mostrarError();
    } else {
        actualizarDisplay(resultado);
        op1 = null;
        operadorActual = null;
    }
}


const normalizar = (n) => +(String(n).replace(',', '.'));
const formatear = (n) => String(n).replace('.', ',');
const aRadianes = (grados) => grados * Math.PI / 180;

function actualizarDisplay(valor) {
    
    const redondeado = Math.round(valor * 1e10) / 1e10;
    display.innerText = formatear(redondeado);
}

function mostrarError() {
    display.innerText = 'Error';
    op1 = null;
    operadorActual = null;
}
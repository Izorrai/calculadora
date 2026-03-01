'use strict';

const etiquetas = [
    '%', '^', 'C', '/',
    '7', '8', '9', 'X',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '√', 'sin', 'cos', 'tan',
    '+/-', '0', ',', '='
];

const operaciones = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    'X': (a, b) => a * b,
    '/': (a, b) => b === 0 ? 'Error' : a / b,
    '^': (a, b) => a ** b
};

let display, op1, op, op2;

globalThis.addEventListener('DOMContentLoaded', () => {
    display = document.querySelector('#display');
    cargarBotonera();
});

function cargarBotonera() {
    const botonera = document.querySelector('#botonera');

    for (const etiqueta of etiquetas) {
        const boton = document.createElement('button');
        boton.innerText = etiqueta;
        botonera.appendChild(boton);
    }
}



describe('Operaciones Calculadora', () => {
    test('Suma correctamente 2 + 2', () => {
        expect(2 + 2).toBe(4);
    });

    test('Evita división por cero', () => {
        const division = (a, b) => b === 0 ? 'Error' : a / b;
        expect(division(10, 0)).toBe('Error');
    });

    test('Raíz cuadrada de 9 es 3', () => {
        expect(Math.sqrt(9)).toBe(3);
    });
});
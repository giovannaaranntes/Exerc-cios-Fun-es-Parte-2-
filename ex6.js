// 6. Array de Funções
const operations = [
    function soma(a, b) {
        return a + b;
    },
    function subtracao(a, b) {
        return a - b;
    },
    function multiplicacao(a, b) {
        return a * b;
    }
];

const a = 4;
const b = 2;

operations.forEach((op, index) => {
    console.log(`Operação ${index + 1}:`, op(a, b));
});

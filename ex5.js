function applyFunction(fn, value) {
    return fn(value);
}

// Exemplo de uso:
function square(x) {
    return x * x;
}

console.log(applyFunction(square, 5)); // Saída: 25
console.log(applyFunction(x => x + 10, 7)); // Saída: 17

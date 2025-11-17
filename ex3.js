// 3. Fatorial com Recursão
function factorial(n) {
    if (typeof n !== "number" || n < 0) {
        throw new Error("O valor deve ser um número inteiro não negativo.");
    }

    // Caso base
    if (n === 0 || n === 1) {
        return 1;
    }

    // Passo recursivo
    return n * factorial(n - 1);
}

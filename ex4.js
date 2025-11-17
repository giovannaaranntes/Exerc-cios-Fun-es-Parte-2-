// 4. Contagem Regressiva Recursiva
function countDown(n) {
    if (typeof n !== "number" || n < 1) {
        throw new Error("O valor deve ser um número inteiro maior ou igual a 1.");
    }

    console.log(n);

    if (n > 1) {
        countDown(n - 1); // chamada recursiva
    }
}

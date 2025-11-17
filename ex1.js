// 1. Validação Simples de Número
function validateNumber(n) {
    if (typeof n === "number") {
        return true;
    } else {
        throw new Error("O valor informado não é um número.");
    }
}

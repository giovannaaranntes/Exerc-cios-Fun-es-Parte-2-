// 9. Callback Matemático
function calculate(a, b, callback) {
    if (typeof callback !== "function") {
        throw new Error("O terceiro parâmetro deve ser uma função (callback).");
    }

    return callback(a, b);
}

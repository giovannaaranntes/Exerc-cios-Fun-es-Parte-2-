// 10. Mensagem Formatada com Callback
function formatMessage(msg, formatter) {
    if (typeof formatter !== "function") {
        throw new Error("O segundo parâmetro deve ser uma função (formatter).");
    }

    return formatter(msg);
}

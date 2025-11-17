// 11. Requisição Simulada
function fakeRequest(url, callback) {
    console.log(`Fazendo requisição para: ${url}...`);

    setTimeout(() => {
        callback(null, "OK");
    }, 1000); // 1 segundo
}

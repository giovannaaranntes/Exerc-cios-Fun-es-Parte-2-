// 12. Encadeamento de Chamadas
fakeRequest("https://exemplo.com/1", (err, res1) => {
    if (err) {
        console.error("Erro na requisição 1:", err);
    } else {
        console.log("Resposta 1:", res1);

        fakeRequest("https://exemplo.com/2", (err, res2) => {
            if (err) {
                console.error("Erro na requisição 2:", err);
            } else {
                console.log("Resposta 2:", res2);

                fakeRequest("https://exemplo.com/3", (err, res3) => {
                    if (err) {
                        console.error("Erro na requisição 3:", err);
                    } else {
                        console.log("Resposta 3:", res3);
                    }
                });
            }
        });
    }
});

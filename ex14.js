// 14. Contador com Intervalo
function countToFive() {
    let count = 1;
    const intervalId = setInterval(() => {
        console.log(count);
        if (count === 5) {
            clearInterval(intervalId); // para o intervalo
        }
        count++;
    }, 1000); // 1 segundo de intervalo
}

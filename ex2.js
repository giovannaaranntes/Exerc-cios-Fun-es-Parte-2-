// 2. Validação de Nome e Idade
function validateUser(name, age) {
    const nameIsValid = typeof name === "string" && name.trim().length > 0;
    const ageIsValid = typeof age === "number" && age >= 0;

    if (nameIsValid && ageIsValid) {
        return true;
    } else {
        throw new Error("Dados inválidos: nome deve ser uma string não vazia e idade deve ser um número >= 0.");
    }
}

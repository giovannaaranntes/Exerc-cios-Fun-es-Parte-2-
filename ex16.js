// 16. Arrow com this
const obj = {
    name: "Alice",
    
    // Função tradicional
    sayThisTraditional: function() {
        console.log("Tradicional:", this.name);
    },

    // Arrow function
    sayThisArrow: () => {
        console.log("Arrow:", this.name);
    }
};

// Chamadas
obj.sayThisTraditional(); // Tradicional: Alice
obj.sayThisArrow();       // Arrow: undefined (ou pode ser outro valor do contexto global)

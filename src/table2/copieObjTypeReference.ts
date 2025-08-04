interface User {
  nom: string;
  age: number;
  preferences: {
    theme: string;
    language: string;
  };
}

// Problème : Copie de référence
const utilisateur1: User = {
  nom: "Alice",
  age: 25,
  preferences: {
    theme: "dark",
    language: "fr"
  }
};

const utilisateur2 = utilisateur1; // ❌ Copie la référence, pas l'objet

utilisateur2.age = 30;
console.log(utilisateur1.age); // 30 - L'original est modifié !
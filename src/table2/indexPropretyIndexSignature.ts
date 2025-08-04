//index signature simple  

interface StringDictionary {
  [key: string]: string;  // Toute propriété string retourne une string
}

// Utilisation
const dictionnaire: StringDictionary = {
  nom: "Alice",
  ville: "Paris",
  pays: "France"
};

// Accès dynamique
const propriete = "nom";
console.log(dictionnaire[propriete]); // "Alice"


//index signature avec type commplexe 

interface MixedData {
  [key: string]: string | number | string[] | { [nested: string]: any };
}

const data: MixedData = {
  title: "Mon Article",
  views: 1250,
  tags: ["typescript", "javascript", "programmation"],
  metadata: {
    author: "Alice",
    publishDate: "2024-01-15",
    category: "tech"
  }
};




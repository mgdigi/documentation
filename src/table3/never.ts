//Représente un type qui ne devrait jamais arriver

// Fonction qui ne retourne jamais (throw ou boucle infinie)
function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    while (true) {
        // Boucle infinie
    }
}

// Utilisation avec des unions exhaustives
type couleurs = "red" | "green" | "blue";

function handlecouleurs(couleurs: couleurs): string {
    switch (couleurs) {
        case "red":
            return "Rouge";
        case "green":
            return "Vert";
        case "blue":
            return "Bleu";
        default:
            // Si on ajoute une nouvelle couleur à couleurs sans mettre à jour cette fonction,
            // TypeScript nous alertera ici
            const exhaustiveCheck: never = couleurs;
            throw new Error(`Couleur non gérée: ${couleurs}`);
    }
}

// Never dans les types conditionnels
type NonNullablee<T> = T extends null | undefined ? never : T;

type Example1 = NonNullablee<string>; // string
type Example2 = NonNullablee<string | null>; // string
type Example3 = NonNullablee<null>; // never

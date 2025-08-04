// Pour définir un ensemble de constantes nommées


// Enum avec valeurs personnalisées
enum HttpStatus {
    OK = 200,
    NotFound = 404,
    InternalServerError = 500
}

function handleResponse(status: HttpStatus) {
    switch (status) {
        case HttpStatus.OK:
            console.log("Succès !");
            break;
        case HttpStatus.NotFound:
            console.log("Page non trouvée");
            break;
        case HttpStatus.InternalServerError:
            console.log("Erreur serveur");
            break;
    }
}

// Enum de chaînes
enum Color {
    Red = "rouge",
    Green = "vert",
    Blue = "bleu"
}

let favoriteColor: Color = Color.Red;
console.log(favoriteColor); // "rouge"

// Enum const (plus optimisé)
const enum Size {
    Small = "S",
    Medium = "M",
    Large = "L"
}

let shirtSize: Size = Size.Medium; // Sera remplacé par "M" à la compilation
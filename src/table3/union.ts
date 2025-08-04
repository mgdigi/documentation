// Permet à une variable d'avoir plusieurs types possibles

// Union de base
let id: string | number;
id = "abc123";  // ✅ OK
id = 123;       // ✅ OK
// id = true;   // ❌ Erreur !

// Union avec des types personnalisés
type Status = "loading" | "success" | "error";
let currentStatus: Status = "loading";

// Fonctions avec unions
function formatId(id: string | number): string {
    // Type narrowing avec typeof
    if (typeof id === "string") {
        return id.toUpperCase(); // TypeScript sait que id est string
    } else {
        return id.toString(); // TypeScript sait que id est number
    }
}



// Union discriminée (avec propriété commune)
interface Circle {
    kind: "circle";
    radius: number;
}

interface Rectangle {
    kind: "rectangle";
    width: number;
    height: number;
}

type Shape = Circle | Rectangle;

function getArea(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2; // TypeScript sait que c'est Circle
        case "rectangle":
            return shape.width * shape.height; // TypeScript sait que c'est Rectangle
    }
}

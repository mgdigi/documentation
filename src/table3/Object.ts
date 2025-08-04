//Types pour les objets

// Object de base
let utilisateur: object = { name: "Alice", age: 30 };
// Mais on ne peut pas accéder aux propriétés avec 'object'


// person.id = 2; // ❌ Erreur ! readonly

// Type object avec index signature
interface Dictionary {
    [key: string]: any;
}

let dict: Dictionary = {
    name: "Alice",
    age: 30,
    active: true
};

// Type object avec méthodes
interface Calculator {
    result: number;
    addValue(value: number): void;
    reset(): void;
}

let calc: Calculator = {
    result: 0,
    addValue(value: number) {
        this.result += value;
    },
    reset() {
        this.result = 0;
    }
};

// Record utility type
type utilisateurRole = "admin" | "utilisateur" | "guest";
type Permission = Record<utilisateurRole, string[]>;

let permissions: Permission = {
    admin: ["read", "write", "delete"],
    utilisateur: ["read", "write"],
    guest: ["read"]
};
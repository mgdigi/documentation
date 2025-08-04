// Spécifier ce qu'une fonction retourne

// Types de retour explicites
function add(a: number, b: number): number {
    return a + b;
}

function greet(name: string): string {
    return `Hello, ${name}!`;
}

function isEven(num: number): boolean {
    return num % 2 === 0;
}

// Type de retour inféré (TypeScript devine automatiquement)
function produit(a: number, b: number) {
    return a * b; // TypeScript sait que c'est number
}

// Fonction qui retourne un objet
function createPerson(name: string, age: number): { name: string; age: number; isAdult: boolean } {
    return {
        name,
        age,
        isAdult: age >= 18
    };
}

// Fonction avec type de retour union
function processValue(value: string | number): string | number {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    return value * 2;
}

// Fonction avec type de retour générique
function wrapInArray<T>(value: T): T[] {
    return [value];
}

// Fonction async avec Promise
async function fetchUser(id: number): Promise<{ id: number; name: string }> {
    // Simulation d'une requête
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ id, name: `User ${id}` });
        }, 1000);
    });
}

// Fonction avec type de retour conditionnel
function convert<T extends string | number>(value: T): T extends string ? number : string {
    if (typeof value === "string") {
        return parseInt(value) as any;
    }
    return value.toString() as any;
}
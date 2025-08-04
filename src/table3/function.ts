//Types pour les fonctions

// Déclaration de type fonction
type MathOperation = (a: number, b: number) => number;

let ajout: MathOperation = (a, b) => a + b;
let multiply: MathOperation = (a, b) => a * b;

// Fonction avec plusieurs paramètres
type Logger = (message: string, level?: "info" | "warn" | "error") => void;

let log: Logger = (message, level = "info") => {
    console.log(`[${level.toUpperCase()}] ${message}`);
};

// Interface pour fonction
interface EventHandler {
    (event: string, callback: () => void): void;
}

let events: EventHandler = (event, callback) => {
    console.log(`Listening for ${event}`);
    callback();
};

// Fonction avec paramètres optionnels et par défaut
type Greeter = (name: string, greeting?: string) => string;

let greet: Greeter = (name, greeting = "Hello") => {
    return `${greeting}, ${name}!`;
};

// Fonction avec rest parameters
type SumAll = (...numbers: number[]) => number;

let sumAll: SumAll = (...numbers) => {
    return numbers.reduce((sum, num) => sum + num, 0);
};

console.log(sumAll(1, 2, 3, 4, 5)); // 15

// Callbacks
type Callback<T> = (data: T) => void;

function fetchData<T>(url: string, callback: Callback<T>) {
    // Simulation d'une requête
    setTimeout(() => {
        callback({} as T);
    }, 1000);
}
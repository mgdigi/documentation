//Objets définis inline sans nom

// Object anonyme simple
let config: { host: string; port: number; ssl: boolean } = {
    host: "localhost",
    port: 3000,
    ssl: false
};

// Fonction avec paramètre objet anonyme
function createUser(data: { name: string; email: string; age?: number }) {
    return {
        id: Math.random(),
        ...data,
        createdAt: new Date()
    };
}

let newUser = createUser({
    name: "Bob",
    email: "bob@example.com"
});

// Array d'objets anonymes
let products: { id: number; name: string; price: number }[] = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mouse", price: 25 }
];

// Objet anonyme avec méthodes
let service: {
    name: string;
    start(): void;
    stop(): void;
    isRunning(): boolean;
} = {
    name: "Database Service",
    start() {
        console.log(`${this.name} started`);
    },
    stop() {
        console.log(`${this.name} stopped`);
    },
    isRunning() {
        return true;
    }
};

// Objet anonyme imbriqué
let settings: {
    app: {
        name: string;
        version: string;
    };
    database: {
        host: string;
        port: number;
        credentials: {
            username: string;
            password: string;
        };
    };
} = {
    app: {
        name: "MyApp",
        version: "1.0.0"
    },
    database: {
        host: "localhost",
        port: 5432,
        credentials: {
            username: "admin",
            password: "secret"
        }
    }
};
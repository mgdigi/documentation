// Créer des types réutilisables

// Alias de type simple
type UserId = number;
type UserName = string;

let identi: UserId = 123;
let nomU: UserName = "Alice";

// Alias pour union
type statut = "pending" | "approved" | "rejected";
type Priority = "low" | "medium" | "high";

// Alias pour objet
type point = {
    x: number;
    y: number;
};

type user = {
    id: UserId;
    name: UserName;
    status: Status;
    priority: Priority;
    location: Point;
};

// Alias générique
type reponse<T> = {
    success: boolean;
    data: T;
    message: string;
};

type Userreponse = reponse<User>;
type Usersreponse = reponse<User[]>;

// Alias avec fonctions
type events<T> = (event: T) => void;
type AsyncFunction<T, R> = (data: T) => Promise<R>;

// Alias conditionnel
type NonNull<T> = T extends null | undefined ? never : T;

// Alias avec manipulation de types
type Optional<T> = {
    [K in keyof T]?: T[K];
};

type RequiredUser = User;
type PartialUser = Optional<User>; // Toutes les propriétés deviennent optionnelles
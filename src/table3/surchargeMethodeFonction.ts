//Permet de définir plusieurs signatures pour une même fonction

// Surcharge de fonction
function combine(a: string, b: string): string;
function combine(a: number, b: number): number;
function combine(a: boolean, b: boolean): boolean;
function combine(a: any, b: any): any {
    return a + b;
}

// Utilisation
let result1 = combine("Hello ", "World"); // string
let result2 = combine(5, 3); // number
let result3 = combine(true, false); // boolean (true devient 1, false devient 0)

// Surcharge plus complexe
function createDate(timestamp: number): Date;
function createDate(year: number, month: number, day: number): Date;
function createDate(dateString: string): Date;
function createDate(value: number | string, month?: number, day?: number): Date {
    if (typeof value === "number" && month !== undefined && day !== undefined) {
        return new Date(value, month - 1, day); // month - 1 car Date commence à 0
    } else if (typeof value === "string") {
        return new Date(value);
    } else {
        return new Date(value); // timestamp
    }
}

// Utilisation
let date1 = createDate(1640995200000); // timestamp
let date2 = createDate(2023, 12, 25); // année, mois, jour
let date3 = createDate("2023-12-25"); // string

// Surcharge avec des classes
class Calculator {
    // Surcharge de méthode
    add(a: number, b: number): number;
    add(a: string, b: string): string;
    add(a: number[], b: number[]): number[];
    add(a: any, b: any): any {
        if (typeof a === "number" && typeof b === "number") {
            return a + b;
        } else if (typeof a === "string" && typeof b === "string") {
            return a + b;
        } else if (Array.isArray(a) && Array.isArray(b)) {
            return [...a, ...b];
        }
    }
}

let calc = new Calculator();
console.log(calc.add(5, 3)); // 8
console.log(calc.add("Hello", "World")); // "HelloWorld"
console.log(calc.add([1, 2], [3, 4])); // [1, 2, 3, 4]
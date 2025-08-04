//permet d'extraire les elements individuelles d'une structure de donnees 


//spread avec des tableaux
const legumes : string[] =  ["pomme de terre", "patate", "carotte"]
const fruits : string[] = ['banane', 'orange', 'mangue', 'raisin', 'freize']

const all : string[] = [...legumes,'poivre rouge', 'oignon', ...fruits]

// console.log(all);

//spread avec des objets 

interface Personne {
    prenom: string;
    nom : string;
    address: Object;
    age: number ;
    profession : string;


}

const personne : Personne = {
    'prenom' : "mohamed",
    'nom' : "gueye",
    'address' : {
        'city' : "malika Mer",
        'postal': 17000,
        'appartement': "villa"
    },
    'age' :18,
    'profession': 'etudiant'
}


const complementInfo: Personne = {
    ...personne,
    'age': 35,
    'profession': "developpeur full stack "
}

// console.log(complementInfo);

//spread  dans les parammtres de fonction

//Rest Parametre
// function creerMessage(...tab : number[]){
//     return tab.reduce((total, nombre) => total + nombre, 0);
// }

// console.log(creerMessage(14,16,25, 25))
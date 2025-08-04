// Objets contenant d'autres objets

interface Adresse {
    cite : string,
    appartement : number,
    villa : string,

}

interface Contact  {
    numero : number,
    email : string

}

interface infoComplet{
    nom : string,
    prenom: string,
    contact : Contact, //objet imbrique
    adresse: Adresse   //objet imbrique
}

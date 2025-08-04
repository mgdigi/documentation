// Permet de fusionner plusieurs types en un seul.

type travailleur = {nom : string}
type poste = {libelle : string}

type entreprise = travailleur & poste;

const employer :  entreprise = {
    nom : " seck",
    libelle : "developpeur"
}
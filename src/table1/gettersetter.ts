/* 
Permettent de contrôler l'accès aux propriétés d'une classe.

*/
class Compte {
  private _solde = 0;

  get solde() {
    return this._solde;
  }

  set solde(val: number) {
    if (val >= 0) this._solde = val;
  }
}

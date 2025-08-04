"use strict";
/*
1- Include
Définit les fichiers et dossiers à inclure dans la compilation TypeScript.
// inclure tous les dossier fichier ts du dossier src
// "include": ["src/etoile etoile/..]

2-Files
 Liste manuelle et exclusive des fichiers à compiler.
 Si files est défini, TypeScript ignore include et exclude.

"files": ["src/index.ts", "src/utils.ts"]
uniquement les  fichiers dans le file seroonnt  comppiler

3-  RootDir
Définit le répertoire racine du code source.
Cela permet de garder une structure propre entre rootDir et outDir.

"rootDir": "src",
"outDir": "dist"

4-removeComments
Si true, supprime tous les commentaires dans les fichiers JavaScript générés.
"removeComments": true

5- noEmitOnError
 Si true, empêche TypeScript de générer des fichiers .js s’il y a des erreurs dans le code .ts.
"noEmitOnError": true


*/

function creerProjet(nom,description){
    return {
        id: Date.now(),
        nom: nom,
        description: description,
        taches: []
    };
}
function supprimerProjet(){
    console.log("projet suppirmé ")
    console.log("supprime")
}
const projetDemo = creerProjet("projet demo","projet de test pour projectmanager")
console.log("projet crée",projetDemo)